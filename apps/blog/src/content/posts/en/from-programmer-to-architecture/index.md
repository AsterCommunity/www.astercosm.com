---
title: "From Writing Code to Writing Boundaries"
description: "Where the three repositories came from, and how my thinking shifted from writing implementations to writing boundaries."
publishedAt: 2027-01-02
authors: ["apts-1547"]
tags: ["architecture"]
---

## A "good start" after joining

Great, you've just joined this company, and your manager gives you a task: build a web application that other people will use.

You think about it for a while, and decide to build a cloud drive. But you have no reusable architecture to start from, and nobody has already written the pieces for you. So you build your own implementation from scratch. Everything lives in that one repository. You implement all of it yourself: every feature it should have, plus task scheduling, system scheduling, thread scheduling, and so on.

Your manager takes a look, is very happy with it, and pushes it to production. Several months later, your manager comes to you again: "Hey, we're playing Minecraft now, and we want to build our own Yggdrasil protocol server. You should work on that next." You think about it for a moment: "Okay, let's just move what we already have over." So you create another repository and copy the code from the cloud drive straight into it. Soon the second web service is up and running.

But later you notice a problem: why does this thing have two implementations? Why am I implementing the same thing twice? Won't the two copies drift apart? So you go to your manager and ask for permission to create another repository for the code that should be shared and managed in one place.

OK. Now you have three repositories: a cloud drive, a game server, and... a library repository?

## It started with a 503

It started with a production incident.

A service wouldn't come up. It just kept returning 503. You spend a long time debugging, reading the code and checking the environment, and then you notice something: the cloud drive is fine, and the game server is fine too. So why is only that one service having this problem?

You think about it for a while, and finally, with the help of an AI agent, you find it in some corner of the repository: this piece of code was literally written as `return 503`.

So you sit down and think hard about where this came from. Is it a protocol mismatch between our services? Well, that's one thing. Is it a bug in our code? Well, you could say that too. But is that the real reason underneath?

You do have a shared library repository, but is it really your shared library? Or is it just a pile of unrelated functions, instead of something every service can build on and trust, something that ties your code together and makes it easier to develop and maintain?

And so, you begin a long journey.

## Layer it before you reuse it

You realize the way you used to write code can't solve this problem anymore, so you go to your all-powerful manager for answers.

But your manager is more of a middle-of-the-road type. He only says one thing: "Why are you turning it into something big and messy? Why don't you think about layering it?"

At first you don't understand what he means, so you dump another pile of random stuff into the shared library, and run into bug after bug.

Just before you're about to get fired, you remember that sentence again: right, why don't we layer it first, and turn this code into a reliable architecture?

You look back at your messy shared library, think for a while, and first cut out almost all of its features.

After cutting, the library is suddenly much emptier.

Only then do you seriously think about the word "layering." You rearrange the functions into directories and realize that isn't layering at all. Real layering means each layer only knows what it should know, and can only depend on the layers below it.

At the very bottom are the primitives that don't care about business logic at all: time, IDs, errors, logging, metrics, validation, HTTP, process, and other basics. They only answer "how do we make this more reliable?" They have no idea what a cloud drive, a game server, or any other service is.

One level up are mechanisms: database connections and transactions, migrations, caching, configuration loading and hot reload, background tasks, the mail outbox, audit logging, runtime lifecycle and shutdown. These are hard to get right, so they belong in the shared library, letting every service use the same implementation. The library provides "how"; the product decides "what."

Above that, the shared library stops writing business logic for the product and only defines how products plug in: products implement hooks and declare their capabilities, policies, and validation rules, and the library calls those declarations inside its flows. Authentication flows belong to the library, for example, while "what profile rows this account has, what the mail says, what the password policy is" belongs to the product. Process roles are declared by the product; the library only cares which capabilities it needs.

At the very top is the product itself: business entities, routes, permissions, NodeMode, deployment profile, task kinds, audit events. The library doesn't know the product. The product builds on the library while keeping its own business semantics.

Once things are split this way, there's really just one rule: dependencies only point down. A higher layer can call a lower layer; a lower layer can't know anything about a higher one. On top of that, two hard rules: the store and migration for a table live in the domain that owns that table; and products use the library only through intention-level APIs, never touching the library's internal tables.

Then you look back at that big, messy shared library and figure out what should really remain: a foundation that can hold every service up.

<figure>

![Four layers: primitives, mechanisms, product integration contract and product layer; dependencies point only down](../../../../assets/posts/from-programmer-to-architecture/layered-architecture-en.webp)

<figcaption>Layering: dependencies only point down</figcaption>
</figure>

## You adopted the library, but it doesn't constrain the product

After redesigning all of this, everything feels much cleaner. You have a clear map of responsibilities; if something goes wrong again, you know which part to look at. Damn, why is this thing so easy to maintain?

It runs smoothly for a few days, and then production blows up again.

This time the problem isn't copied code. I've adopted the shared library, but the library doesn't force the product to use it the right way, so the product goes off and does its own thing again.

OK, the boss comes to hold you accountable again. You bow your head, apologize, promise it won't happen again, and then go back to thinking:

Why did this product write it this way at this critical point, while another product wrote it a different way, a wrong way?

Didn't I already write it very clearly in the docs? Why does it still get written this way? Is there another way to make the product write it only this way?

So you go online looking for a solution.

## Make the wrong code fail to compile

Luckily, the language your organization chose is Rust. Rust has a very strict type system, and the compiler can reject all kinds of unreasonable code before it ever runs.

So you decide to make good use of the compiler. If we can solve the problem at compile time, why wait for production to blow up? Isn't it better to solve it early?

You start moving the rules that "the docs keep repeating but products still get wrong" into the type system, one by one.

Start with the most ordinary one: run migrations before creating a store. Before, this relied on comments and a startup check. If someone forgot, the service might still come up and only blow up when a query hit a missing table. If the check ran late, the product had already connected and built a pool by the time the error appeared. You want to move it forward so that code with the wrong order doesn't compile. So the store constructor now takes only a `Ready` proof, and the migration/preflight flow is the only place that produces `Ready`:

```rust
let ready = run_migrations(&db).await?; // only this returns Ready
let store = Store::connect(&ready, ...)?; // Store::connect accepts only &Ready
```

Now if you forget migrations, `let store = ...` has no argument to pass. Without running migrations you cannot construct a `Store`, regardless of who remembers what.

Transactions follow the same idea. Before, transaction APIs took a connection or a pool, so it was easy to grab a fresh connection inside a function that already had a transaction open and write through it, leaving the two sides disagreeing on commit or rollback. Or you'd save the transaction object in a variable and carry it back out to commit later. Now the `_in` APIs that must share the product's transaction accept only a transaction reference: a plain pool doesn't implement that sealed trait, and `TransactionRef` is tied to the callback's lifetime, so carrying it out fails to compile. You can't "open a transaction outside and commit later"; you stay inside the boundary.

Destructive background work is another one. The old pattern was `if lease.is_held()` and then delete below. Between the check and the actual delete, another worker could take the lease; a branch that forgot the check could still delete. Now `check_fence_in` returns `Locked<'t, RuntimeLeaseFence>`, and follow-up writes have to bind that witness to read the clock and get a write entry point. `Locked` is also `#[must_use]`; if you just take a bool and skip the check, the write methods aren't even callable. Once an old worker is superseded by a new owner, the fence check fails on the lease row, and it can't get a `Locked` at all.

The component registry had the same problem. Before, products could push components straight into the registry, and roles, health checks, and shutdown order each went their own way until startup noticed something was missing. Now `RuntimeComponentBundle::register` requires a `Registration` argument, and `Registration` has private fields, so only the crate itself can construct it. There's also a `compile_fail` doctest proving the outside can't construct that value, which means a product can't bypass the registry and call `register` on its own.

Some mistakes are just spelling and dirty data. Lease IDs use `ReverseDns`, so a typo or bad format fails at compile time. `MasterKey`, `PublicOrigin`, and `PublicSiteOrigins` are validated newtypes, so dirty strings can't enter downstream flows. Closed string enums use `str_enum!` / `wire_enum!` to generate parsing and serde, which reject unknown values, so products don't have to hand-write a parser that might miss a branch.

Slowly you notice the compiler is the reviewer that never forgets. It doesn't remember what you wrote in the docs; it only reads signatures. But it doesn't get tired, and it won't let you off because a deadline is close. Any rule that can be expressed through types, visibility, and return values gets stopped before merge.

Of course, the type system isn't everything. It can enforce "can this value be constructed, is this witness present," but not "did the product take the path you designed," and it can't prove "is this rule itself tested." Some constraints need Clippy, some need CI guards, and the rest goes to tests and mutation checks.

But at least everything you could hand to the compiler is now the compiler's job.

<figure>

![Four compile-time gates: migration-ready proof, TransactionRef, Locked<RuntimeLeaseFence> and Registration](../../../../assets/posts/from-programmer-to-architecture/type-witnesses-en.webp)

<figcaption>Handing the rules to the compiler</figcaption>
</figure>

## Hand the responsibility to someone else

One day, while poking around `cargo` commands, you stumble on something called Clippy, and realize Rust's built-in linter has this many rules you can use.

So you run Clippy and everything turns red. How is anyone supposed to handle that?

So after spending 15 days slowly cleaning up Clippy warnings, you decide to put the system to work.

### Let Clippy review your code first

You start handing the rules you always had to remind reviewers about to Clippy: no `unwrap`, `expect`, `panic`, `todo`, or `unreachable` in non-test code; no direct calls to dangerous low-level entry points, like writes that bypass transactions, locks, or counters, or reading the system clock directly with `Utc::now()`; exemptions must be written as `#[expect(clippy::..., reason = "...")]`, and an `allow` without a reason doesn't count.

What's more, this ban list isn't written by each repository on its own. The organization turns it into a shared contract and syncs it across every service repository; CI checks that the list hasn't drifted, and every banned entry has a canary proving it still matches real code instead of silently doing nothing. If a rule is no longer needed, someone notices instead of leaving it there forever.

Running `-D warnings` on both toolchains is the same idea: the stable compiler and the minimum supported version both have to pass, so a new warning that only shows up on one of them doesn't wait until release.

Clippy is a tireless reviewer that never worries about saving your face. It doesn't forget, doesn't get tired, and won't let you off just because you said "let's leave it for now."

### CI guards what types and Clippy can't

Later you realize some things can't be solved by Clippy and Rust's type system alone: the dependency graph, component dependencies, file length, test-plan coverage, public API path rules. So, being a big GitHub fan, you discover CI.

You put a row of tiny guard scripts into CI, each checking exactly one thing, and each invoked by name: dependencies may only point from higher layers to lower ones; the component dependency graph has no cycles and no edges to unregistered components; no single file may exceed 1000 lines; every test target must be covered by a declared test set; every public API item has exactly one public path; error classification by message text is banned; TODOs must carry a removal condition or an issue link...

The scripts have tests too. Every new rule needs a mutation check proving its own assertion actually catches the mutation; otherwise the rule is just a wish in a document. If a guard fails, the merge is refused, and no reviewer has to remember it.

<figure>

![Gates before a PR can merge: compile, Clippy, CI guard scripts, tests and mutation checks](../../../../assets/posts/from-programmer-to-architecture/ci-guards-en.webp)

<figcaption>Gates before a PR can merge</figcaption>
</figure>

By now, types, Clippy, and CI have blocked most of the things you used to have to remember on your own. But there are still questions they can't answer: did products actually integrate the way you designed? Are the shared library's hooks reasonable? Is the abstraction actually usable? Only products, tests, and real migrations can answer those.

## But the shared library isn't omnipotent

You find your shared library coupling itself to products more and more, becoming the thing that holds product development back.

A single product data action has two functions in the shared library, and the two functions might even differ slightly, plus a pile of forwarding functions.

You think hard about why, and remember what your manager told you before: layering. When you write code, you always think about making the shared library reach into the product. But why isn't it the product that plugs into the shared library? Why should the shared library carry things that the product is supposed to implement?

You realize your current architecture can't support this system anymore. Congratulations, you've entered the third round of refactoring.

This third round is different from the first two. The first two were about adding things: features, rules, checks. This time, the first thing you do is reverse the dependency arrow.

Before, when you wrote the shared library, you were thinking "the shared library needs to plug into the product": whenever something happened in a product, you added a function to the library. The cloud drive needed one set of account actions, the game server needed another, so the library ended up with two functions that were almost the same but not quite, plus a pile of thin forwarding functions. Every new product made the library grow one more layer, until it became something between a shared library and a product controller: everyone was dragged along by it, and nobody dared touch it.

You start asking a more basic question: why does the shared library need to know the product? Why can't the product know the shared library instead?

So you flip the direction.

The shared library no longer imports any product and no longer knows the difference between a cloud drive and a game server. It defines only two things. First, the mechanisms themselves: account flows, transaction boundaries, locks and fences, migrations, task queues, the mail outbox, audit, runtime lifecycle, shutdown order. Second, the contract for how a product plugs in: a trait, a set of capability declarations, some return types, and an error boundary. A product implements that trait, attaches its policies, data, mail templates, and audit actions, and then explicitly passes the implemented object into the library.

Take account flows. The library owns the order, transactions, and locks for registration, sign-in, password changes, account deletion, and account purge; it doesn't know what this product's profile table looks like, what business rows to clear when deleting an account, or what email to send. So the library defines a set of hooks, the product implements them, and the library calls them inside its flows. Before, the library had two `create_*_account` functions; now there's only one `create_account`, and the differences live in the hooks the product hands in.

Take process roles. At first you wanted the library to define the `all / api / worker` enum too. Later you realized product responsibilities aren't exactly the same: some products have primary/follower nodes, some don't; some roles consume tasks, some provide other capabilities. So the library doesn't define product roles. It only defines the capabilities it cares about: whether the process serves the API, whether it participates in the task runtime, which status groups health checks need. Products define their own role enums, implement a trait that declares those capabilities, and pass the role object into the library's runtime. The library decides which components to register, how probes evaluate, and what metric label to attach based only on capabilities. Primary/follower mode and deployment profile are product values the library doesn't even need to know about.

That's when you understand what layering actually means. You can rearrange code into four directories and still have none of it. What matters is that dependencies flow in one direction: products depend on the library, and the library doesn't depend on products. When the library needs product information, it doesn't reach into the product; the product hands in declarations and callbacks. The library is the foundation and skeleton; the product is the layer built on top.

You also start deleting things. Two similar functions become one; forwarding functions are removed; only the best API survives. Old callers are migrated in one pass, with no compatibility shims left behind. The best API is the one that's hard to misuse, even if it has fewer functions. Abstractions that "someone might need someday" are postponed until someone actually needs them.

<figure>

![Product and shared library: compile-time dependency points from product to library, and at runtime the library calls product hooks](../../../../assets/posts/from-programmer-to-architecture/hooks-boundary-en.webp)

<figcaption>Library and product: compile-time dependency and runtime callback</figcaption>
</figure>

After the third refactor, the shared library may even be smaller. But for the first time it's a real foundation: products build on it, and it doesn't need to know who they are. What differs between products stays with the products; what's shared lives in the library; where they need to cooperate, they use contracts and callbacks instead of the library reimplementing every product.

## The rules themselves need to be verified

Once your rules live in types, Clippy, and CI, you feel pretty good at first: every rule has its own check, and everything looks solid.

But soon you realize that all-green tests don't mean the rules actually work.

A test might just repeat the implementation: if the implementation is wrong, the test is wrong with it. Or it only covers the happy path, never reaching the branch where the rule fails. Or the assertion is too weak: "not empty" counts as passing even when what's inside is completely wrong. You think you're verifying the rule; really you're just confirming the code finished running without crashing.

So you start doing mutation checks: deliberately break one rule and see whether a test turns red.

For example, for "a task-consuming process is only ready when every consumer is ready," you delete the condition, change `&&` to `||`, or remove the scheduled group from the check. If the tests are still green, that rule was never caught by its own assertion. Or for "an old worker can't write after a new owner takes over," you bypass the fence check. If the test doesn't turn red, that protection is just sitting in the code looking pretty.

Every new rule must have a mutation that its own assertion catches. If you can't write that mutation, either the test is too weak or the rule was never really in effect. Writing an if doesn't count as a rule; a test or guard yelling stop when someone breaks it does.

Tests need layers too. The shared library has its own conformance tests: mechanism behavior, boundaries, failure paths, results on multiple database backends, and even whether middleware emits identical response headers on two HTTP adapters. Products don't each write their own "pretty much the same" tests. They reuse the library's test support (temporary databases, containers, controllable clocks, scripted notifiers) and add only tests for their own adapter layer: how hooks are implemented, how errors map, how config is read, how routes are mounted.

That way products test "did I wire it up correctly," and the library tests "does the mechanism itself still hold." If both sides test the same thing, you just end up with two sets of green tests reassuring each other.

Finally, you start taking failure paths seriously. Before, you wrote code thinking about success first: the file uploads, the account is created, the mail goes out. After doing architecture, you think about failure first: what if the process dies in the middle of committing a transaction? What if a migration is half done while another instance is waiting on the lock? What if an old worker is still writing after being superseded? What if the process exits before the audit record is confirmed? What if an external side effect already happened, but locally you don't know whether the commit succeeded?

That's how you end up with transaction boundaries and post-commit effects, migration locks, schema reconciliation and frozen snapshots, lease fencing and "an old owner can't overwrite new state," the audit recovery rule "only preserve, never auto-replay," and typed errors with failure classification. The system still fails sometimes; these designs answer whether it knows what to do when it does.

What tests really prove is that you get caught when you break something. It sounds a bit grim, but once it clicks, you actually sleep better.

## The products are the real acceptance test for the library

The library's tests, contracts, and guards are all in place, and you feel ready to declare, "this shared library is fine now."

But soon you realize the library saying it's good doesn't count. Whether a shared library is actually good only shows up when real products use it: is the API comfortable, are interfaces missing, does the boundary really connect, did a product quietly write a workaround, do config and lifecycle fight each other in a real deployment. Your own tests only cover scenarios you thought of; product integration uncovers everything you didn't.

So you do something counterintuitive: you freeze the shared library and stop adding features at will.

One product finishes its migration first, and another migrates step by step to the library's latest HEAD. Wait until both products finish, then release beta.1. During that window, only a problem that actually blocks migration is allowed to change the library; everything else, like "hey, I noticed we could optimize this too," goes into the backlog until migration is done.

You used to think architecture was the final design diagram. Now you realize migration itself is part of the architecture.

You end up facing several versions of the truth at once: the library's latest HEAD, the old release a product still runs, and the in-progress migration branch. The migration stack gets long, and some layers in the middle don't even compile. Some capabilities are already wired up while the old implementation is still sitting in the product; some mechanisms already exist in the library but the product hasn't adopted them yet. Every extra version line adds the cost of "which one is actually true right now"; every uncompilable intermediate state adds the risk of "we can only guess by reading the code."

So "done" can't just mean "the branch was moved over." It needs checkable criteria: a clean checkout compiles, tests, Clippy, and CI are all green; both products finally pin to the same library release instead of dangling on different commits; API gaps found during migration are fixed before beta.1 or tracked in issues; upgrade and deployment smoke tests pass; and everything actually lands on the main branch instead of a long-lived branch being treated as the release baseline.

beta.1 is more like a gate. Only after two real products have run on top of it has the shared library passed acceptance.

<figure>

![Library version line and two product migration lines converging at the beta.1 gate](../../../../assets/posts/from-programmer-to-architecture/migration-timeline-en.webp)

<figcaption>Library and product migration timeline</figcaption>
</figure>

And only then do you remember: the three repositories in this story have had real names all along.

## This is how AsterCosmos came to be

Of course, the real us is not that much of a ragtag operation. We made `fmt`, Clippy, and CI hard requirements from day one.

But this story is still our development history.

In the beginning, we only had one product demand, AsterDrive, so we put everything in one repository and implemented it all there, with no "shared library" convention. Later, as our products grew in number, the idea of a shared library emerged, what became AsterForge, and we used aster-automation and other mechanisms to formalize how we work.

Most recently, in December, we've been slowly migrating AsterForge toward a more foundational, more library-like implementation. AsterYggdrasil has already integrated it, and AsterDrive is still migrating step by step.

Looking back, our history has had detours and things we didn't do well. But as this article says, some of these are problems architecture can solve; if we can fix them, we should fix them properly.

But if you really made me work at the company in this article, damn, what a ragtag crew, I'd run, bro, I'd run.

These are things you should have gotten right in your architecture on day one.

## So what do you do when you write code?

The story is over. You might ask: this is your repository, what does it have to do with my code?

Next time you're writing code and unsure about something, flip back to the earlier chapters first.

If you don't know whether a feature belongs in a product or the shared library, go back to the layering chapter. Ask who owns it: is it business semantics for one product, or a mechanism every service should reuse? If you're not sure how to guarantee a rule, go back to the chapters on types, Clippy, and CI: can you make the wrong code fail to compile? If the compiler can't express it, can Clippy or a CI guard catch it? Fall back to tests and mutation checks. After writing it, go back to the chapter on tests and failure paths and ask again: what if the process dies mid-commit, what if it runs twice, what if an old worker is still writing, and which assertion turns red when someone breaks this rule? When you're about to merge or migrate, go back to the product acceptance chapter: are old versions still running, are tests and builds green, did anyone leave a workaround behind?

Most of these were patched in after we climbed out of our own holes. We didn't know them on day one.

A few engineering suggestions of our own: delete what you can, and avoid forwarding functions, compatibility shims, and two nearly identical APIs; keep the shared library from knowing products, and let products pass in hooks and explicit parameters when the library needs something; write rules for machines first, because types, Clippy, CI guards, and tests are more reliable than docs; record decisions in issues or docs instead of relying on verbal agreements; keep migrations short, because a baseline that compiles and passes tests is more useful than a chain of pretty branches; let products run the library before calling it good instead of relying only on its unit tests.

You don't need to become an architect before writing code this way. Next time you open your editor, re-read the earlier chapters first. That's more useful than another checklist.

If this article helps you skip one duplicate implementation, delete one forwarding function, or ask one more time "whose responsibility is this?", that's enough.

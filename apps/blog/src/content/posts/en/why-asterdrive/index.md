---

title: "Why AsterDrive"
description: "AsterDrive started as a small file browser and grew into a self-hosted file platform. What it does, what it leaves out, and why it is written in Rust."
publishedAt: 2026-12-24
authors: ["apts-1547"]
tags: ["asterdrive"]
cover: ../../../../assets/posts/why-asterdrive/cover.png
---

AsterDrive's first alpha was really just a file browser.

You could upload, download, and if you deleted something by mistake, pull it back out of the trash.

Back then I wasn't trying to build a full private cloud, and I didn't start by drawing an architecture diagram packed with arrows. I just wanted a place that felt right to use: files go up, files come down, and anything deleted by accident comes back out of the recycle bin.

The original motivation wasn't grand either. I had used some self-hosted cloud drives. Some features sat behind the commercial edition, and some of the interactions I touched every day never quite worked the way I wanted. Large uploads would stall now and then, and I couldn't easily tell whether the problem was the software, the network, or how I had deployed it.

They weren't completely unusable. I just couldn't see myself depending on them long term.

So I started writing my own.

## I walk in and immediately find three requirements

A cloud drive comes down to two things: files go up and come down, and anything deleted can be recovered from the trash.

Upload and download are the entrance. The recycle bin is trust. People click the wrong thing; scripts have bugs; menus get hit by mistake. If a file system doesn't leave room for me to regret a mistake, I won't trust it with anything important.

That's why the first version of AsterDrive did something very plain: it gave a file a place it could safely stop.

Once a file arrives, it needs directories, permissions, a recycle bin, versions, and locks. When something goes wrong, I at least need to know what happened instead of getting a single "upload failed." Background cleanup must not quietly swallow files that are still referenced, and deleting or restoring something can't stop at flipping a UI flag.

None of this shows up directly on the interface, but it decides whether I dare actually use the thing.

<figure>

![AsterDrive v0.5.1 user workspace](../../../../assets/posts/why-asterdrive/workspace.webp)

<figcaption>AsterDrive v0.5.1 user workspace</figcaption>
</figure>

Later, files needed more than a place to stop.

Once the first needs were met, I wanted to make AsterDrive a transfer station.

A file doesn't stay on your computer forever. It might go to object storage like S3 or RustFS, stay on OneDrive, or get sent to another AsterDrive node.

Files don't only enter through an "Upload" button on a web page, either. Browsers, WebDAV clients, office editors, public share pages, and background jobs can all move content in or out of the system.

So the question became:

> Once a file is in, how does it reliably get to where it needs to go?

That's how AsterDrive grew storage policies, policy groups, remote nodes, and various large-file upload methods, one piece at a time. These things had long outgrown the file-browser category. They were what remained after answering "where should this file go, and how does it get there reliably?" over and over.

For the person using it, though, the action is still dragging a file into a workspace. Whether it ends up in a local directory, object storage, or a remote node shouldn't require every user to learn the provider SDK first.

<figure>

![Files can go all kinds of places. AsterDrive v0.5.1 admin storage policies page](../../../../assets/posts/why-asterdrive/storage-policies.webp)

<figcaption>Files can go all kinds of places. AsterDrive v0.5.1 admin storage policies page</figcaption>
</figure>

## Staying away from an everything private cloud, while leaving room for extensions

The more features I added, the more I needed to remind myself what AsterDrive was not going to do. Building software is a headache.

Right now it has personal and team workspaces, sharing, a recycle bin, version history, WebDAV, and WOPI. It works with common WebDAV clients, and it can open Office files through services like OnlyOffice or Collabora. But calendars, contacts, chat, and mail, the things established private clouds like Nextcloud carry around, are not going into AsterDrive's core, and they never will.

<figure>

![Opening a document in AsterDrive through WOPI with OnlyOffice](../../../../assets/posts/why-asterdrive/wopi-onlyoffice.webp)

<figcaption>Opening a document in AsterDrive through WOPI with OnlyOffice</figcaption>
</figure>

We just want to focus on doing files well: how a file gets here, which platform we should send it to, who has permission to take it away, and after it leaves, how long we should keep its versions and records.

Holding the line on the core doesn't mean welding every door shut. I'd like people to plug in notifications, automation, and other workflows through plugins as they need them: AsterDrive handles files, and the extensions carry the rest. That extension mechanism is still being designed.

So AsterDrive isn't for everyone. If all you want is a web page over one directory, it may be too heavy. If you need a full office collaboration suite, it isn't enough. It fits people who want control over where their files go and how long they live, and who also need workspaces, sharing, large uploads, and multiple storage backends.

## From usable to something I'm willing to hand my files to

0.4.0, released in July 2026, is the version where AsterDrive began to have a complete product shape.

That release line filled in the download center, moving files between personal and team workspaces, direct browser uploads to OneDrive, public share navigation, and a batch of auth boundaries. WebDAV stopped being "the client connects, so it works" and picked up Litmus tests as a repeatable compatibility baseline.

<figure>

![AsterDrive v0.4.0 download center, rebuilt](../../../../assets/posts/why-asterdrive/download-center.webp)

<figcaption>AsterDrive v0.4.0 download center, rebuilt</figcaption>
</figure>

The work toward 0.5.0 didn't rush to add more pages. We cleaned up places that had been vague.

More concretely, we went after the parts that ran but couldn't explain why they ran: uploads no longer guess at state, WebDAV protocol handling is separated from file business logic, and multi-instance deployments no longer rely on luck behind a load balancer. State that should be shared is shared, and paths we aren't confident about yet are explicitly refused.

The interface doesn't get a prettier button out of any of this, but it decides whether the system can explain what went wrong, and whether I'll dare keep entrusting files to it. I'd rather write down where it falls short than hand users a "theoretically this should work" and let them carry the project's risk.

## So, Gul'dan, what's the price?

AsterDrive doesn't have a mature desktop or mobile sync client yet. If what you need most is two-way sync of local folders like Dropbox, it isn't the right choice right now. When sync goes wrong, the cost tends to be much higher than a failed web upload. We deliberately slowed that work early on, though a fellow developer has recently been pushing in that direction. Once it actually works reliably, we'll show it.

### Two things I still keep thinking about

One is what happens after a file is modified. If only a small part changed, why send the whole file again?

AsterDrive can already resume an interrupted upload, but finishing the rest of the trip is different from moving only the parts that changed. To do the latter properly, I still need to work out how files should be split, which content can be shared between versions, and when data nobody needs any more can actually be cleaned up. Until those books balance, delta upload is just a name that sounds impressive.

The other happens right at the door: where should this upload go this time?

Right now a policy group looks more like a simple traffic director: check the file size, then take the first storage backend that fits in order. Later I'd like it to be more specific: images stay here, large files go there; two object storage backends take roughly their share by ratio, and while one is down for maintenance, nothing goes its way. Ideally, after it picks, it can turn around and tell me why it chose here and not there.

Both are on the roadmap, but a nice plan doesn't replace code that actually runs. Once they solve the next real upload, AsterDrive can count them as its own.

## Why is the code in Rust, anyway

The short answer: I already write Rust.

The longer answer is that Rust fits the way I want to ship things. AsterDrive can embed its frontend assets in a single server binary, starts on SQLite by default, and doesn't ask you to assemble a whole runtime first. The type system also suits upload states, storage capabilities, and deployment boundaries, and it surfaces state combinations that shouldn't exist early.

Other languages can write file services too. Rust hasn't solved distributed systems, database migrations, or domain modeling for me either; a five-hundred-line service function is still a five-hundred-line disaster in Rust. Still, for AsterDrive, it lines up with what I wanted: stable, predictable, and easy to change.

(By the way, AsterDrive v0.4.0 running in Docker on my own server sits under 35 MB of resident memory, and around 40 MB under heavier concurrency. I'm pretty happy with that.)

## Even the worst outcome shouldn't mean starting from zero

I hope people use AsterDrive, of course. If it could one day pay my bills, that would be great. A project that other people need gives its author a reason to keep putting time in. That's a practical reality.

But if the worst happens and not many people use it, I still want it to be a complete, open project someone can pick up and keep changing. It uses the MIT license, and the code, migrations, frontend, and docs all sit in a public repository. People can read it, deploy it, fork it, or grow a different direction out of my ideas.

I don't want a project to be alive only as long as it stays in my hands. AsterDrive started because the tools I tried didn't fit how I used them. If someone else runs into the same friction later, they at least shouldn't have to start from an empty directory.

It might not become the biggest self-hosted file project. Most likely it won't.

But I'll keep writing it into a place I'm willing to trust with my own files.

## If you want to try it

AsterDrive ships Docker images. Start with the [quick trial guide](https://drive.docs.astercosm.com/start/quick-trial/). The first launch walks you through creating an admin account and a default storage policy. Running locally over HTTP needs different cookie settings from a real HTTPS deployment, so follow the guide.

Code, issues, and release history live in the [AsterDrive GitHub repository](https://github.com/AsterCommunity/AsterDrive). More on deployment, backups, WebDAV, storage backends, and multi-instance boundaries is in the [AsterDrive documentation](https://drive.docs.astercosm.com/).

Every current feature is in the public repository and official images. There are no voucher codes and no paid tier to unlock. If you run it and hit a problem, open a GitHub issue with your environment, version, and reproduction steps.

May it work smoothly for you.

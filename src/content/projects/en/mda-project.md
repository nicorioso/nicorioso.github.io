---
description: How MDA_project publishes an interactive story with ASP.NET Core, PostgreSQL and Next.js. Drafts, permissions, concurrent edits and limits.
---

## The problem

MDA_project tells a fictional story set in October 2007 as if it were happening on a social network wall. Its writer needs to prepare drafts, order events by the date in the story and decide when each part is published, without readers seeing anything early.

## My role

I am the only person with commits in the repository: data model, editorial panel, API and public site. I develop it with help from Codex.

## Decisions and costs

### Separating writing from reading

The editorial panel and the API are two separate applications. The panel uses a PostgreSQL role that can write; the API uses another one with read permission only.

**Cost:** more processes to start and more permissions to maintain with each migration. **Benefit:** a flaw in the public API cannot modify the story.

### Keeping the rules in the model

Entities cannot be changed freely: they validate texts, dates and states in their own methods. A post, for example, only accepts a new character or date while it is a draft. You can see it in [the CharacterPost class](https://github.com/nicorioso/MDA_project/blob/a853495c2dcfc46df86c37f5e7e65cf6a84a9a5b/src/Mda.Core/Character.cs).

**Cost:** more code than with public properties. **Benefit:** a rule is written once and applies to the whole panel.

### Hiding drafts in a single place

The API queries threads and clippings through [shared filters](https://github.com/nicorioso/MDA_project/blob/a853495c2dcfc46df86c37f5e7e65cf6a84a9a5b/src/Mda.Core/Story.cs) that exclude anything unpublished. The migration that added drafts also refuses to roll back while any exist, so they cannot become public by accident.

**Cost:** rolling back that version requires resolving the drafts first or restoring a backup. **Benefit:** the rule for what is public is not repeated in every query.

### Detecting simultaneous changes

Posts and clippings store a row version. If another session changed the same content, the panel warns instead of overwriting it.

**Cost:** the content has to be reopened and the change repeated. **Benefit:** no edit is lost without notice.

## Known limits

- It is in development and only runs locally; there is no version published online yet.
- It has no automated tests. The README describes a manual verification.
- The wall loads every post, without pagination.
- The panel supports a single editor user, defined through configuration.

## Result

- The editorial flow is implemented: characters, drafts, publishing, replies, reactions and clippings.
- The README explains how to set up the database, the roles and the three applications.
- The code is public.

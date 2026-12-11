---
title: "Short, specific title: what the bug is and where"
lang: en            # en or ar (ar makes the page right-to-left)
tags: [bug bounty, idor]
summary: "One sentence that shows up in the blog list."
---

This file is a template. Files in `_drafts` are never published.
To write a real post, copy this into a new file in `_posts` named like `2027-01-15-short-title.md`.

## Summary

What you found, on which kind of target, and how bad it was. Two or three sentences.

## Steps to reproduce

1. Log in as user A.
2. Open the profile page and capture the request in Burp Suite.
3. Change the `user_id` parameter to user B's ID.

```http
GET /api/v1/profile?user_id=1337 HTTP/1.1
Host: target.example
```

## Impact

What an attacker could actually do with it.

## Fix

What the team changed, or what you recommended.

![Screenshot of the response](/assets/posts/example.png)

> Only publish after the bug is fixed and the program allows disclosure.
> Blur tokens, emails and internal hostnames in every screenshot.

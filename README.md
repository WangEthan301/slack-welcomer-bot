# Slack Welcomer Bot

A slack bot by Ethan Wang that welcomes those who join his channel (with a few more features)

## What it does
This slack bot says a custom welcome message when a user or app joins #ethanwang.

Unique feature 1: If a user says "two twos", the bot responds with "my poo poos". 
Unique feature 2: If a user uses the slash command "/ethanwang", the bot responds with a custom message including the time it is for me (ET).

## How it works
I programmed in TypeScript and used Slack's API to detect events, user messages, and slash commands. It was tested in development using ngrok, and is now deployed using Vercel serverlessly.

demo:
https://hackclub.enterprise.slack.com/archives/C0D0E3FQVUH

![alt text](image.png)

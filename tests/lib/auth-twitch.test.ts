import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";

vi.mock("@/lib/prisma", () => ({ default: {} }));

import { initiateTwitchOAuth } from "@/lib/auth-twitch";

const redirectUriOf = (url: string) => new URL(url).searchParams.get("redirect_uri");

describe("initiateTwitchOAuth redirect_uri", () => {
  afterEach(() => {
    delete process.env.TWITCH_REDIRECT_URI;
  });

  it("bevorzugt TWITCH_REDIRECT_URI wenn gesetzt, auch bei lokalem Request", () => {
    process.env.TWITCH_REDIRECT_URI = "https://www.nerdiction.de/api/auth/twitch/callback";
    const request = new NextRequest("http://localhost:3000/api/auth/twitch/login");
    expect(redirectUriOf(initiateTwitchOAuth(request))).toBe(
      "https://www.nerdiction.de/api/auth/twitch/callback"
    );
  });

  it("fällt auf Request-Origin zurück, wenn TWITCH_REDIRECT_URI nicht gesetzt ist", () => {
    const request = new NextRequest("https://www.nerdiction.de/api/auth/twitch/login");
    expect(redirectUriOf(initiateTwitchOAuth(request))).toBe(
      "https://www.nerdiction.de/api/auth/twitch/callback"
    );
  });

  it("fällt ohne Request auf TWITCH_REDIRECT_URI zurück", () => {
    process.env.TWITCH_REDIRECT_URI = "https://www.nerdiction.de/api/auth/twitch/callback";
    expect(redirectUriOf(initiateTwitchOAuth())).toBe(
      "https://www.nerdiction.de/api/auth/twitch/callback"
    );
  });

  it("nutzt Base-URL-Fallback ohne Request und ohne TWITCH_REDIRECT_URI", () => {
    process.env.NEXT_PUBLIC_BASE_URL = "http://localhost:3000";
    expect(redirectUriOf(initiateTwitchOAuth())).toBe(
      "http://localhost:3000/api/auth/twitch/callback"
    );
    delete process.env.NEXT_PUBLIC_BASE_URL;
  });
});

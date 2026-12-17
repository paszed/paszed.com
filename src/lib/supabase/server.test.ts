import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@supabase/supabase-js", () => ({ createClient: vi.fn() }));

describe("server Supabase client", () => {
  beforeEach(() => {
    vi.stubEnv("SUPABASE_URL", "");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
    vi.clearAllMocks();
  });

  it("creates the client lazily and reuses it", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service-role-key");

    const { createClient } = await import("@supabase/supabase-js");
    const client = { source: "test" };
    vi.mocked(createClient).mockReturnValue(client as unknown as ReturnType<typeof createClient>);

    const { getSupabase } = await import("./server");
    expect(createClient).not.toHaveBeenCalled();

    expect(getSupabase()).toBe(client);
    expect(getSupabase()).toBe(client);

    expect(createClient).toHaveBeenCalledExactlyOnceWith(
      "https://example.supabase.co",
      "service-role-key",
    );
  });

  it.each([
    ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"],
    ["SUPABASE_SERVICE_ROLE_KEY", "NEXT_PUBLIC_SUPABASE_URL"],
  ])("allows module loading without %s", async (missing, present) => {
    vi.stubEnv(missing, "");
    vi.stubEnv(present, "configured");

    const { getSupabase } = await import("./server");
    const { createClient } = await import("@supabase/supabase-js");

    expect(createClient).not.toHaveBeenCalled();
    expect(() => getSupabase()).toThrow("Missing Supabase environment variables");
    expect(createClient).not.toHaveBeenCalled();
  });
});

it("prefers the server-side Supabase URL when configured", async () => {
  vi.stubEnv("SUPABASE_URL", "http://127.0.0.1:3101");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "local-test-key");

  try {
    const { getSupabase } = await import("./server");
    const { createClient } = await import("@supabase/supabase-js");

    getSupabase();

    expect(createClient).toHaveBeenCalledExactlyOnceWith(
      "http://127.0.0.1:3101",
      "local-test-key",
    );
  } finally {
    vi.unstubAllEnvs();
    vi.resetModules();
    vi.clearAllMocks();
  }
});

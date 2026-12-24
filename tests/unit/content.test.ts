import { describe, expect, it } from "vitest";
import { focusAreas } from "@/content/focus-areas";
import { impactStats } from "@/content/impact";
import { primaryNavigation } from "@/content/navigation";
import { projects } from "@/content/projects";
import { stories } from "@/content/stories";

describe("content integrity", () => {
  it("publishes four focus areas with unique slugs", () => {
    expect(focusAreas).toHaveLength(4);
    expect(new Set(focusAreas.map((area) => area.slug)).size).toBe(4);
  });

  it("does not publish unverified projects, stories or impact figures", () => {
    expect(projects).toHaveLength(0);
    expect(stories).toHaveLength(0);
    expect(impactStats.filter((stat) => stat.approved)).toHaveLength(0);
  });

  it("keeps stories out of primary navigation until content exists", () => {
    expect(primaryNavigation.some((item) => item.href === "/stories/")).toBe(false);
  });
});

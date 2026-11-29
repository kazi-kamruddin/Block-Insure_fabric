import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { cn } from "./cn";
import { Button, Field, Input, Select, Textarea } from "./controls";
import { BadgeFrame, BentoCard, Callout, EmptyState, KeyValue, KeyValueRow, MonoHash, SectionHeader, Skeleton, Table, TelemetryDot } from "./surfaces";

it("joins optional classes and keeps cards and headings semantic", () => {
  expect(cn("workCard", false, undefined, "workCardWide")).toBe("workCard workCardWide");
  const html = renderToStaticMarkup(<BentoCard id="verification-card" className="workCard">
    <SectionHeader><h2>Verify evidence</h2></SectionHeader>
    <EmptyState>No evidence yet.</EmptyState>
  </BentoCard>);
  expect(html).toMatch(/<article[^>]+id="verification-card"/);
  expect(html).toContain("<h2>Verify evidence</h2>");
  expect(html).toContain("No evidence yet.");
});

it("preserves native form controls, values, associations and disabled states", () => {
  const html = renderToStaticMarkup(<form>
    <Field label="Claim ID"><Input name="claimId" defaultValue="synthetic-claim-01" /></Field>
    <Field label="Outcome"><Select name="outcome" defaultValue="REVIEW"><option value="REVIEW">Review</option></Select></Field>
    <Field label="Decision note"><Textarea name="reason" defaultValue="Synthetic review note" /></Field>
    <Button tone="primary" type="submit" disabled>Record</Button>
    <Button>Cancel</Button>
  </form>);
  expect(html).toContain("Claim ID<input");
  expect(html).toContain('name="claimId"');
  expect(html).toContain('value="synthetic-claim-01"');
  expect(html).toContain('value="REVIEW" selected=""');
  expect(html).toContain("Synthetic review note</textarea>");
  expect(html).toMatch(/<button[^>]*type="submit"[^>]*>Record/);
  expect(html).toMatch(/<button[^>]*disabled=""/);
  expect(html).toMatch(/<button[^>]*type="button"[^>]*>Cancel/);
});

it("retains status hooks, explicit announcements and visible state text", () => {
  const html = renderToStaticMarkup(<Callout tone="pending" role="status" className="evidenceWarning">
    <BadgeFrame className="status status-oracle_failed status-pending">Oracle did not auto-approve</BadgeFrame>
    <TelemetryDot pulse />
    <Skeleton />
  </Callout>);
  expect(html).toContain('role="status"');
  expect(html).toContain("evidenceWarning");
  expect(html).toContain("status-oracle_failed status-pending");
  expect(html).toContain("Oracle did not auto-approve");
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("status-dot-pulse");
  expect(html).toContain("motion-safe:animate-pulse");
});

it("preserves copyable identifiers and table semantics", () => {
  const value = "0123456789abcdef".repeat(4);
  const html = renderToStaticMarkup(<>
    <KeyValue><KeyValueRow term="Transaction ID"><MonoHash value={value} /></KeyValueRow></KeyValue>
    <Table><caption>Ledger events</caption><tbody><tr><th scope="row">Block</th><td>101</td></tr></tbody></Table>
  </>);
  expect(html).toContain("<dl");
  expect(html).toContain("<dt");
  expect(html).toContain("<dd");
  expect(html).toContain('title="' + value + '"');
  expect(html).toContain(">" + value + "</code>");
  expect(html).toContain("<caption>Ledger events</caption>");
  expect(html).toContain('<th scope="row">Block</th>');
});

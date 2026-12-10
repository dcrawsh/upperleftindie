import { NextRequest } from "next/server";
import { AdminAuthError, assertAdminRequest } from "@/lib/admin-auth";
import { enhanceReply, ReplyEnhancerError } from "@/lib/reply-enhancer";
import { getSubmission, SupabaseRequestError } from "@/lib/submissions";

export const runtime = "nodejs";

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    assertAdminRequest(req);

    const { id } = await context.params;
    const submission = await getSubmission(id);

    if (!submission) {
      return Response.json({ error: "Submission not found." }, { status: 404 });
    }

    const body = (await req.json().catch(() => ({}))) as {
      subject?: unknown;
      message?: unknown;
    };
    const subject = asTrimmedString(body.subject);
    const message = asTrimmedString(body.message);

    if (!subject || !message) {
      return Response.json(
        { error: "Write a subject and response before enhancing it." },
        { status: 400 }
      );
    }

    if (subject.length > 200 || message.length > 4000) {
      return Response.json(
        { error: "The subject or response is too long to enhance." },
        { status: 400 }
      );
    }

    const enhanced = await enhanceReply({
      contactName: submission.contact_name.trim(),
      artistName: submission.artist_name.trim(),
      trackTitle: submission.track_title?.trim() ?? "",
      bio: submission.artist_bio?.trim() ?? "",
      submissionDetails: [
        submission.genre && `Genre: ${submission.genre.trim()}`,
        submission.city && submission.region
          ? `Location: ${submission.city.trim()}, ${submission.region.trim()}`
          : submission.city?.trim() || submission.region?.trim(),
        submission.notes?.trim() && `Artist notes: ${submission.notes.trim()}`,
        submission.song_link && `Track link: ${submission.song_link.trim()}`,
        submission.bandcamp_link &&
          `Bandcamp: ${submission.bandcamp_link.trim()}`,
        submission.social_link && `Social: ${submission.social_link.trim()}`,
      ]
        .filter(Boolean)
        .join("\n"),
      subject,
      message,
    });

    return Response.json(enhanced);
  } catch (error) {
    console.error("reply enhancement error", error);

    if (error instanceof AdminAuthError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof SupabaseRequestError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    if (error instanceof ReplyEnhancerError) {
      return Response.json({ error: error.message }, { status: error.status });
    }

    return Response.json(
      { error: "The reply could not be enhanced." },
      { status: 500 }
    );
  }
}

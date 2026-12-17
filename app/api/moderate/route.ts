
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json(
        { error: "Please upload an image." },
        { status: 400 }
      );
    }

    if (!image.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files are allowed." },
        { status: 400 }
      );
    }

    if (image.size > 10 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image must be smaller than 10 MB." },
        { status: 413 }
      );
    }

    return NextResponse.json({
      success: true,
      status: "received",
      filename: image.name,
      message: "Image received. Moderation service integration is pending."
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process image." },
      { status: 500 }
    );
  }
}

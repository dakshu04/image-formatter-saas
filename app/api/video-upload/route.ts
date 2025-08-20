import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

// Cloudinary config
cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

interface CloudinaryUploadResult {
    public_id: string;
    bytes: number
    duration?: number
    [key: string]: unknown;
}

export async function POST(request: NextRequest) {
  const { userId } = await auth();

  
  try {
        if (!userId) {
        return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
        );
    }

        if(!process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
            !process.env.CLOUDINARY_API_KEY ||
            !process.env.CLOUDINARY_API_SECRET
        ) {
            return NextResponse.json({
                error: "Cloudinary credentials not found"
            }, {
                status: 500
            })
        }

        const formData = await request.formData();
        const file = formData.get("file") as File | null;
        const title = formData.get("title") as string;
        const description = formData.get("description") as string;
        const originalSize = formData.get("originalSize") as string;



        if (!file) {
        return NextResponse.json(
            { error: "File not found" },
            { status: 400 }
        );
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const result = await new Promise<CloudinaryUploadResult>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
            { 
                resource_type: "video",
                folder: "video-uploads",
                transformation: [
                    { quality: "auto",
                        fetch_format: "mp4"
                    }
                ]
            },
            (error, result) => {
            if (error) {
                reject(error);
            } else if (result) {
                resolve(result as CloudinaryUploadResult);
            } else {
                reject(new Error("Cloudinary result is null"));
            }
            }
        );
        uploadStream.end(buffer);
        });

        const video = await prisma.video.create({
            data: {
                title,
                description,
                publicId: result.public_id,
                originalSize: originalSize,
                compressSize: String(result.bytes),
                duration: result.duration || 0
            }
        })
        return NextResponse.json(video)
    } catch (error) {
        console.error("Upload video failed:", error);
        return NextResponse.json(
        { error: "Upload video failed" },
        { status: 500 }
        );
    } finally {
        await prisma.$disconnect()
    }
}

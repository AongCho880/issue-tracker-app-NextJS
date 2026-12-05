import authOptions from "@/app/auth/authOptions";
import prisma from "@/prisma/client";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Only signed-in users need the user list (for assigning issues)
  const session = await getServerSession(authOptions);
  if (!session)
    return NextResponse.json({}, { status: 401 });

  // Expose only what the assignee dropdown needs; never emails or tokens
  const users = await prisma.user.findMany({
    select: { id: true, name: true, image: true },
    orderBy: { name: 'asc' }
  });
  return NextResponse.json(users);
}

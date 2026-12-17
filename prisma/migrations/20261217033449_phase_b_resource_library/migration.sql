-- CreateEnum
CREATE TYPE "ResourceType" AS ENUM ('OFFICIAL_DOCS', 'YOUTUBE_VIDEO', 'VIDEO_COURSE', 'ARTICLE', 'PDF', 'INTERACTIVE_TUTORIAL', 'PRACTICE_SITE', 'GITHUB_REPO', 'SAMPLE_PROJECT', 'INFOGRAPHIC', 'DIAGRAM', 'CHECKLIST');

-- CreateEnum
CREATE TYPE "PricingStatus" AS ENUM ('UNKNOWN', 'FREE', 'FREEMIUM', 'PAID');

-- CreateEnum
CREATE TYPE "VerificationStatus" AS ENUM ('VERIFIED', 'NEEDS_REVIEW', 'BROKEN_LINK', 'ARCHIVED');

-- CreateEnum
CREATE TYPE "LessonSection" AS ENUM ('LEARN_BANGLA', 'LEARN_ENGLISH', 'VISUAL_EXPLANATION', 'WATCH_VIDEO', 'OFFICIAL_DOCS', 'READ_MORE', 'PRACTICE_SITE', 'HANDS_ON', 'ASSESSMENT', 'RELATED_TOPICS');

-- CreateTable
CREATE TABLE "ResourceCategory" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "nameBn" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ResourceCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Resource" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "descriptionEn" TEXT NOT NULL,
    "descriptionBn" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "type" "ResourceType" NOT NULL,
    "language" "LanguageCode" NOT NULL,
    "difficulty" "Difficulty" NOT NULL,
    "provider" TEXT NOT NULL,
    "isThirdParty" BOOLEAN NOT NULL DEFAULT true,
    "isOfficial" BOOLEAN NOT NULL DEFAULT false,
    "originalUrl" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "estimatedMinutes" INTEGER,
    "pricing" "PricingStatus" NOT NULL DEFAULT 'UNKNOWN',
    "pricingVerifiedAt" TIMESTAMP(3),
    "pricingEvidence" TEXT,
    "status" "VerificationStatus" NOT NULL DEFAULT 'NEEDS_REVIEW',
    "lastVerifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Resource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LessonResource" (
    "lessonId" TEXT NOT NULL,
    "resourceId" TEXT NOT NULL,
    "section" "LessonSection" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "LessonResource_pkey" PRIMARY KEY ("lessonId","resourceId","section")
);

-- CreateTable
CREATE TABLE "ResourceVerification" (
    "id" TEXT NOT NULL,
    "resourceId" TEXT NOT NULL,
    "status" "VerificationStatus" NOT NULL,
    "httpStatus" INTEGER,
    "finalUrl" TEXT,
    "method" TEXT NOT NULL,
    "note" TEXT,
    "checkedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ResourceVerification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ResourceCategory_slug_key" ON "ResourceCategory"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Resource_slug_key" ON "Resource"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Resource_originalUrl_key" ON "Resource"("originalUrl");

-- CreateIndex
CREATE INDEX "Resource_categoryId_status_idx" ON "Resource"("categoryId", "status");

-- CreateIndex
CREATE INDEX "Resource_type_language_difficulty_idx" ON "Resource"("type", "language", "difficulty");

-- CreateIndex
CREATE INDEX "Resource_topic_idx" ON "Resource"("topic");

-- CreateIndex
CREATE INDEX "Resource_status_lastVerifiedAt_idx" ON "Resource"("status", "lastVerifiedAt");

-- CreateIndex
CREATE INDEX "LessonResource_resourceId_idx" ON "LessonResource"("resourceId");

-- CreateIndex
CREATE INDEX "LessonResource_lessonId_section_sortOrder_idx" ON "LessonResource"("lessonId", "section", "sortOrder");

-- CreateIndex
CREATE INDEX "ResourceVerification_resourceId_checkedAt_idx" ON "ResourceVerification"("resourceId", "checkedAt");

-- AddForeignKey
ALTER TABLE "Resource" ADD CONSTRAINT "Resource_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "ResourceCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonResource" ADD CONSTRAINT "LessonResource_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonResource" ADD CONSTRAINT "LessonResource_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ResourceVerification" ADD CONSTRAINT "ResourceVerification_resourceId_fkey" FOREIGN KEY ("resourceId") REFERENCES "Resource"("id") ON DELETE CASCADE ON UPDATE CASCADE;

"use client";

import { PageHeader, PageBody } from "@/components/common/PageLayout";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@apollo/client/react";
import { formatDistanceToNow } from "date-fns";
import { FilePenLine, Sparkles } from "lucide-react";

import { graphql } from "@/gql";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetMe } from "@/modules/user/api/useGetMe";
import { ShareWorkButton } from "@/modules/post/drafts/ShareWorkButton";

const MyStudioPostsDocument = graphql(`
  query MyStudioPosts {
    myStudioPosts {
      id
      title
      body
      excerpt
      mediaUrl
      mediaStatus
      visibility
      createdAt
      updatedAt
      soma {
        name
        slug
      }
    }
  }
`);

const studioTabs = [
  { value: "all", label: "All work" },
  { value: "DRAFT", label: "Drafts" },
  { value: "APPROVED", label: "Preparing" },
  { value: "NEEDS_CHANGES", label: "Needs changes" },
  { value: "PUBLISHED", label: "Published" },
] as const;

function statusLabel(status: string) {
  return status.toLowerCase().replaceAll("_", " ");
}

export default function StudioPage() {
  const { me, isLoading: meLoading } = useGetMe();
  const { data, loading, error } = useQuery(MyStudioPostsDocument, {
    skip: !me,
  });
  const posts = useMemo(() => data?.myStudioPosts ?? [], [data]);

  if (meLoading) {
    return (
      <main className="site-page">
        <PageHeader
          eyebrow="Your practice"
          title="Studio"
          description="Keep track of work that is being prepared and what is already published."
        />
        <PageBody>
          <StudioSkeleton />
        </PageBody>
      </main>
    );
  }

  if (!me) {
    return (
      <main className="site-page">
        <PageHeader
          eyebrow="Your practice"
          title="Sign in to visit your Studio"
          description="Drafts, review status, and your published work live here."
          action={
            <Button asChild>
              <Link href="/login">Log in</Link>
            </Button>
          }
        />
      </main>
    );
  }

  return (
    <main className="site-page">
      <PageHeader
        eyebrow="Your practice"
        title="Studio"
        description="Keep track of work that is being prepared and what is already published."
        action={<ShareWorkButton variant="default" />}
      />
      <PageBody>
        {error ? (
          <Card className="max-w-xl py-5">
            <CardHeader>
              <CardTitle>Studio is unavailable</CardTitle>
              <CardDescription>Refresh and try again in a moment.</CardDescription>
            </CardHeader>
          </Card>
        ) : loading ? (
          <StudioSkeleton />
        ) : (
          <Tabs defaultValue="all">
            <TabsList variant="pill" className="mb-8 w-full sm:w-fit">
              {studioTabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value} className="max-sm:basis-[30%]">
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {studioTabs.map((tab) => {
              const visiblePosts =
                tab.value === "all"
                  ? posts
                  : posts.filter((post) => post.visibility === tab.value);

              return (
                <TabsContent key={tab.value} value={tab.value} className="mt-0">
                  {visiblePosts.length === 0 ? (
                    <section className="flex flex-col items-start border-y border-border py-12 sm:py-16">
                      <div className="mb-5 flex size-11 items-center justify-center rounded-full bg-accent">
                        <Sparkles className="size-5 text-primary" aria-hidden="true" />
                      </div>
                      <h2 className="font-heading text-2xl font-medium tracking-[-0.03em]">
                        Nothing here yet
                      </h2>
                      <p className="mt-3 mb-6 max-w-sm text-sm leading-6 text-muted-foreground">
                        {tab.value === "all"
                          ? "Your next piece can begin with a single image and a few words."
                          : `No work is ${statusLabel(tab.value)} right now.`}
                      </p>
                      <ShareWorkButton variant="outline" label="Start a post" />
                    </section>
                  ) : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {visiblePosts.map((post) => (
                        <Card
                          key={post.id}
                          className="group overflow-hidden pb-5 transition-colors hover:ring-primary/40"
                        >
                          {post.mediaUrl && (
                            <div className="relative aspect-4/3 overflow-hidden bg-muted">
                              <Image
                                src={post.mediaUrl}
                                alt=""
                                fill
                                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                              />
                            </div>
                          )}
                          <CardHeader className={post.mediaUrl ? undefined : "pt-5"}>
                            <Badge variant="secondary" className="w-fit capitalize">
                              {statusLabel(post.visibility)}
                            </Badge>
                            <CardTitle className="line-clamp-2 text-lg">
                              {post.title}
                            </CardTitle>
                            <CardDescription>
                              s/{post.soma.slug} · updated{" "}
                              {formatDistanceToNow(new Date(post.updatedAt), {
                                addSuffix: true,
                              })}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            {post.visibility === "PUBLISHED" ? (
                              <Button asChild variant="outline" size="sm">
                                <Link href={`/s/${post.soma.slug}/posts/${post.id}`}>
                                  <FilePenLine data-icon="inline-start" />
                                  View work
                                </Link>
                              </Button>
                            ) : (
                              <p className="text-sm text-muted-foreground">
                                {post.visibility === "DRAFT"
                                  ? "Media is being prepared for publication."
                                  : "Publication is being finalized."}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        )}
      </PageBody>
    </main>
  );
}

function StudioSkeleton() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Skeleton className="mb-4 h-11 w-full max-w-lg" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="aspect-4/5 w-full" />
        ))}
      </div>
    </div>
  );
}

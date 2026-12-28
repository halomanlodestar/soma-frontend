/** @format */

import { useQuery } from "@apollo/client/react";
import { graphql, useFragment } from "@/gql";
import { Post } from "../types";

const FeedPost = graphql(`
  fragment FeedPost on FeedItem {
    id
    title
    excerpt
    mediaUrl
    media {
      items {
        originalUrl
        type
        metadata {
          width
          height
        }
      }
    }
    createdAt
    voteCount
    userVoteValue
    commentCount
    soma {
      name
      slug
    }
    author {
      emailVerified
      profile {
        username
        displayName
        avatarUrl
      }
    }
  }
`);

const GET_POSTS = graphql(`
  query GetGlobalFeed {
    posts: getGlobalFeed {
      ...FeedPost
    }
  }
`);

const GET_HOME_POSTS = graphql(`
  query GetHomeFeed {
    posts: getHomeFeed {
      ...FeedPost
    }
  }
`);

export const useGetPosts = (scope: "global" | "home" = "global") => {
  const { data: queryData, loading, error } = useQuery(
    scope === "home" ? GET_HOME_POSTS : GET_POSTS,
    {
      errorPolicy: "all",
      fetchPolicy: scope === "home" ? "cache-and-network" : "cache-first",
    },
  );
  const items = useFragment(FeedPost, queryData?.posts);

  const posts: Post[] | null = items
    ? items.map((item) => ({
        id: item.id,
        title: item.title,
        excerpt: item.excerpt || "",
        mediaUrl: item.mediaUrl || undefined,
        attachments: item.media?.items ?? [],
        createdAt: item.createdAt,
        soma: {
          name: item.soma.name,
          slug: item.soma.slug,
        },
        author: {
          name: item.author.profile.displayName || item.author.profile.username,
          username: item.author.profile.username,
          avatarUrl: item.author.profile.avatarUrl || undefined,
          isVerified: item.author.emailVerified,
          bio: "",
          stats: {
            posts: 0,
            comments: 0,
          },
          awards: [],
        },
        stats: {
          upvotes: item.voteCount,
          comments: item.commentCount,
        },
        userVoteValue: item.userVoteValue,
      }))
    : null;

  return { data: posts, isLoading: loading && !items, error };
};

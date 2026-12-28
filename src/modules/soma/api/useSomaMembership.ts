import { useMutation, useQuery } from "@apollo/client/react";

import { graphql } from "@/gql";

const MySomaMembership = graphql(`
  query MySomaMembership($somaId: String!) {
    mySomaMembership(somaId: $somaId) {
      id
      status
    }
  }
`);

const JoinSoma = graphql(`
  mutation JoinSoma($somaId: String!) {
    joinSoma(somaId: $somaId) {
      id
      status
    }
  }
`);

export function useSomaMembership(somaId: string, isAuthenticated: boolean) {
  const { data, loading, error } = useQuery(MySomaMembership, {
    variables: { somaId },
    skip: !isAuthenticated,
  });
  const [join, { loading: joining }] = useMutation(JoinSoma, {
    variables: { somaId },
    update(cache, { data }) {
      if (!data?.joinSoma) return;
      cache.writeQuery({
        query: MySomaMembership,
        variables: { somaId },
        data: { mySomaMembership: data.joinSoma },
      });
      if (data.joinSoma.status === "ACTIVE") {
        cache.modify({
          id: cache.identify({ __typename: "Soma", id: somaId }),
          fields: { memberCount: (count: number) => count + 1 },
        });
      }
    },
  });

  return {
    status: data?.mySomaMembership?.status,
    loading,
    error,
    join,
    joining,
  };
}

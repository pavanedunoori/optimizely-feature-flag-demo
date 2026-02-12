import { gql } from "@apollo/client";
import { useQuery, useMutation } from "@apollo/client/react";

const GET_FLAG = gql`
  query ($userId: String!, $featureKey: String!) {
    featureEnabled(userId: $userId, featureKey: $featureKey)
  }
`;

const TOGGLE_FLAG = gql`
  mutation ($featureKey: String!, $value: Boolean!) {
    toggleFeature(featureKey: $featureKey, value: $value)
  }
`;

export default function App() {
  const { data, loading, refetch } = useQuery(GET_FLAG, {
    variables: { userId: "user1", featureKey: "new_homepage" },
  });

  const [toggleFeature] = useMutation(TOGGLE_FLAG);

  if (loading) return <p>Loading...</p>;

  const enabled = data.featureEnabled;

  const handleToggle = async () => {
    await toggleFeature({
      variables: {
        featureKey: "new_homepage",
        value: !enabled,
      },
    });

    refetch();
  };

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>
      <h1>Optimizely Feature Flag Demo</h1>

      <p>
        {enabled ? "✅ New homepage enabled" : "❌ Old homepage shown"}
      </p>

      <button
        onClick={handleToggle}
        style={{
          padding: "10px 20px",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        Toggle Feature
      </button>
    </div>
  );
}

import Loader from "../../components/Loader";
import useLabVM from "../../viewmodels/sub admin/useLabsVM";

function Lab() {
  const { allLabsData, loading } = useLabVM();

  console.log(allLabsData, "labs data to display");

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <h1>labs</h1>
    </>
  );
}

export default Lab;

import useLabVM from "../../viewmodels/sub admin/useLabsVM";

function Lab() {
  const { allLabsData } = useLabVM();

  console.log(allLabsData, "labs data to display");

  return (
    <>
      <h1>labs</h1>
    </>
  );
}

export default Lab;

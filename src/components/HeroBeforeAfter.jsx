import ReactCompareImage from "react-compare-image";

const HeroBeforeAfter = () => {
  return (
    <div style={{ width: "500px", margin: "40px auto" }}>
      <ReactCompareImage
        leftImage="/before.jpg"
        rightImage="/after.jpg"
      />
    </div>
  );
};

export default HeroBeforeAfter;

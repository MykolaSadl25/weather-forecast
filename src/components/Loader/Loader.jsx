import { CircularProgress } from "react-loader-spinner";
function Loader() {
  return (
    <CircularProgress
      height="100"
      width="100"
      color="#ffb36c"
      ariaLabel="circular-progress-loading"
      wrapperStyle={{}}
      wrapperClass="wrapper-class"
      visible={true}
      strokeWidth={2}
      animationDuration={1}
    />
  );
}

export default Loader
"use client";
import { useLottie } from "lottie-react";

const MyLottieComponent = ({ animationData }) => {
  const defaultOptions = {
    animationData: animationData,
    loop: true,
    style: {
      height: 600,
      width: 600,
    },
  };

  const { View } = useLottie(defaultOptions);

  return (
    <div className="mx-auto w-full h-full flex items-center justify-center">
      <div className="w-fit">{View}</div>
    </div>
  );
};

export default MyLottieComponent;

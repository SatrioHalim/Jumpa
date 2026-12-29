import { Button } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/router";

interface PropTypes {
  status: "success" | "failed";
}

const Activation = (props: PropTypes) => {
  const router = useRouter();
  const { status } = props;
  return (
    <div className="flex w-screen flex-col items-center justify-center gap-10 p-4">
      <div className="flex flex-col items-center justify-center gap-10">
        <Image
          src={"/images/general/logo.svg"}
          alt="logo"
          width={180}
          height={180}
        ></Image>
        <Image
          src={
            status === "success"
              ? "/images/ilustration/activation_success.svg"
              : "/images/ilustration/activation_failed.svg"
          }
          loading="lazy"
          alt={
            status === "success" ? "activation success" : "activation failed"
          }
          width={300}
          height={300}
        ></Image>
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-foreground text-3xl font-bold">
          {status === "success" ? "Activation Success" : "Activation Failed"}
        </h1>
        <p className="text-ink-muted text-xl font-bold">
          {status === "success"
            ? "Thank you for register account in Jumpa"
            : "Confirmation code is invalid or expired, please try again"}
        </p>
        <Button
          className={"border-mint-deep mt-4 w-fit"}
          variant="primary"
          onClick={() => router.push("/")}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
};

export default Activation;

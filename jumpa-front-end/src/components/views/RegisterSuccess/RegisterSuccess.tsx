import { Button } from "@heroui/react";
import Image from "next/image";
import { useRouter } from "next/router";

const RegisterSuccess = () => {
  const router = useRouter();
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
          src={"/images/ilustration/success.svg"}
          loading="lazy"
          alt="success"
          width={300}
          height={300}
        ></Image>
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-foreground text-3xl font-bold">
          Create Account Success
        </h1>
        <p className="text-xl font-bold text-ink-muted">
          Check your email for account activation.
        </p>
        <Button
          className={"mt-4 w-fit border-mint-deep hover:bg-mint-deep text hover:text-white border-2"}
          variant="outline"
          onClick={() => router.push("/")}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
};

export default RegisterSuccess;

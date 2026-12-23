import FloatingInput from "@/components/commons/FloatingInput";
import { Button, Card, CardContent } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import useRegister from "./useRegister";

const Register = () => {
  const { visiblePassword, handleVisiblePassword } = useRegister();

  return (
    <div className="flex w-full flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20">
      <div className="flex w-2/3 lg:w-1/4 flex-col items-center justify-center gap-10">
        <Image
          src={"/images/general/logo.svg"}
          alt="logo"
          width={180}
          height={180}
        ></Image>
        <Image
          src={"/images/ilustration/login.svg"}
          alt="login"
          width={1024}
          height={1024}
          className="w-2/3 lg:w-full"
        ></Image>
      </div>
      <Card className="w-full max-w-md">
        <CardContent className="p-2 sm:p-6">
          <h2 className="text-heading-2 text-foreground">Create Account</h2>
          <p className="text-small mb-4 text-muted">
            Have an account?&nbsp;
            <Link
              href={"/login"}
              className="font-semibold text-mint-deep hover:underline"
            >
              Login here
            </Link>
          </p>
          <form className="flex w-full flex-col gap-4">
            <FloatingInput
              id="input-fullname"
              label="Fullname"
              type="text"
              variant="primary"
              autoComplete="off"
            />
            <FloatingInput
              id="input-username"
              label="Username"
              type="text"
              variant="primary"
              autoComplete="off"
            />
            <FloatingInput
              id="input-email"
              label="Email"
              type="email"
              variant="primary"
              autoComplete="off"
            />
            <FloatingInput
              id="input-password"
              label="Password"
              type="password"
              variant="primary"
              autoComplete="new-password"
              isVisible={visiblePassword.password}
              onToggleVisible={() => handleVisiblePassword("password")}
            />
            <FloatingInput
              id="input-confirm-password"
              label="Confirm Password"
              type="password"
              variant="primary"
              autoComplete="new-password"
              isVisible={visiblePassword.passwordConfirmation}
              onToggleVisible={() =>
                handleVisiblePassword("passwordConfirmation")
              }
            />
            <Button
              variant="primary"
              size="lg"
              type="submit"
              className={"w-full mt-4"}
            >
              Register
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

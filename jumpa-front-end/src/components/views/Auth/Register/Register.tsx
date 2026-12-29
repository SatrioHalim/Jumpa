import FloatingInput from "@/components/commons/FloatingInput";
import { Button, Card, CardContent, Spinner } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import useRegister from "./useRegister";
import { Controller } from "react-hook-form";
import { cn } from "@/utils/cn";

const Register = () => {
  const {
    visiblePassword,
    handleVisiblePassword,
    control,
    handleSubmit,
    handleRegister,
    isPendingRegister,
    errors,
  } = useRegister();

  return (
    <div className="flex w-full flex-col items-center justify-center gap-10 lg:flex-row lg:gap-20">
      <div className="flex w-2/3 flex-col items-center justify-center gap-10 lg:w-1/4">
        <Image
          src={"/images/general/logo.svg"}
          alt="logo"
          width={180}
          height={180}
        ></Image>
        <Image
          src={"/images/ilustration/login.svg"}
          loading="lazy"
          alt="login"
          width={1024}
          height={1024}
          className="w-2/3 lg:w-full"
        ></Image>
      </div>
      <Card className="w-full max-w-md">
        <CardContent className="p-2 sm:p-6">
          <h2 className="text-heading-2 text-foreground">Create Account</h2>
          <p className="text-small text-muted mb-4">
            Have an account?&nbsp;
            <Link
              href={"/auth/login"}
              className="text-mint-deep font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
          {errors.root?.message && (
            <p className="text-danger mb-2 font-medium">
              {errors?.root?.message}
            </p>
          )}
          <form
            className={"flex w-full flex-col gap-4"}
            onSubmit={handleSubmit(handleRegister)}
          >
            <Controller
              name="fullname"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-fullname"
                  label="Fullname"
                  type="text"
                  variant="primary"
                  autoComplete="off"
                  errorMessage={errors.fullname?.message}
                />
              )}
            ></Controller>
            <Controller
              name="username"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-username"
                  label="Username"
                  errorMessage={errors.username?.message}
                  type="text"
                  variant="primary"
                  autoComplete="off"
                />
              )}
            ></Controller>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-email"
                  label="Email"
                  errorMessage={errors.email?.message}
                  type="email"
                  variant="primary"
                  autoComplete="off"
                />
              )}
            ></Controller>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-password"
                  label="Password"
                  errorMessage={errors.password?.message}
                  type="password"
                  variant="primary"
                  autoComplete="new-password"
                  isVisible={visiblePassword.password}
                  onToggleVisible={() => handleVisiblePassword("password")}
                />
              )}
            ></Controller>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-confirm-password"
                  label="Confirm Password"
                  errorMessage={errors.confirmPassword?.message}
                  type="password"
                  variant="primary"
                  autoComplete="new-password"
                  isVisible={visiblePassword.confirmPassword}
                  onToggleVisible={() =>
                    handleVisiblePassword("confirmPassword")
                  }
                />
              )}
            ></Controller>
            <Button
              variant="primary"
              size="lg"
              type="submit"
              className={"mt-4 w-full"}
            >
              {isPendingRegister ? (
                <Spinner color="current" size="sm"></Spinner>
              ) : (
                "Register"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

import FloatingInput from "@/components/commons/FloatingInput";
import { Button, Card, CardContent, Spinner } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import useLogin from "./useLogin";
import { Controller } from "react-hook-form";

const Login = () => {
  const {
    visiblePassword,
    handleVisiblePassword,
    control,
    handleSubmit,
    handleLogin,
    isPendingLogin,
    errors,
  } = useLogin();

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
          <h2 className="text-heading-2 text-foreground">Login</h2>
          <p className="text-small mt-2 text-muted mb-4">
            Don{"'"}t have an account?&nbsp;
            <Link
              href={"/auth/register"}
              className="text-mint-deep font-semibold hover:underline"
            >
              Register here
            </Link>
          </p>
          {errors.root?.message && (
            <p className="text-danger mb-2 font-medium">
              {errors?.root?.message}
            </p>
          )}
          <form
            className={"flex w-full flex-col gap-4"}
            onSubmit={handleSubmit(handleLogin)}
          >
            <Controller
              name="identifier"
              control={control}
              render={({ field }) => (
                <FloatingInput
                  {...field}
                  id="input-identifier"
                  label="Username or Email"
                  errorMessage={errors.identifier?.message}
                  type="text"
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
            <Button
              variant="primary"
              size="lg"
              type="submit"
              className={"mt-4 w-full"}
            >
              {isPendingLogin ? (
                <Spinner color="current" size="sm"></Spinner>
              ) : (
                "Login"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

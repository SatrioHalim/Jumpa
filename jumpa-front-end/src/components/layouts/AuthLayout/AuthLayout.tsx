import PageHead from "@/components/commons/pageHead";
import { Fragment } from "react/jsx-runtime";

interface PropTypes {
  title: string;
  children: React.ReactNode;
}

const AuthLayout = (props: PropTypes) => {
  const { title, children } = props;
  return (
    <Fragment>
      <PageHead title={title}></PageHead>
      <section className="mx-auto w-full max-w-(--breakpoint-3xl) p-6">{children}</section>
    </Fragment>
  );
};

export default AuthLayout;
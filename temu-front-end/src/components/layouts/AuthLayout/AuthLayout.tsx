import PageHead from "@/components/commons/pageHead";

interface PropTypes {
  title: string;
  children: React.ReactNode;
}

const AuthLayout = (props: PropTypes) => {
  const { title, children } = props;
  return (
    <>
      <PageHead title={title}></PageHead>
      <section className="mx-auto w-full max-w-(--breakpoint-3xl) p-6">{children}</section>
    </>
  );
};

export default AuthLayout;
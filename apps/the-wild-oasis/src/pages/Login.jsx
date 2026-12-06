import styled from "styled-components";
import LoginForm from "../features/authentication/LoginForm";
import Logo from "../ui/Logo";
import Heading from "../ui/Heading";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50);
`;

const Note = styled.p`
  font-size: 1.3rem;
  color: var(--color-grey-500);
  text-align: center;
  line-height: 1.6;
`;

function Login() {
  return (
    <LoginLayout>
      <Logo />
      <Heading as="h4">Log in to your account</Heading>
      <LoginForm />
      <Note>
        Demo login is filled in for you. This hosted version of The Wild Oasis
        keeps its data in your browser, so you can create, edit and delete
        freely.
      </Note>
      <Note>
        Looking for the guest side?{" "}
        <a href="https://the-wild-oasis-saadi.vercel.app/" style={{ color: "var(--color-brand-600)", fontWeight: 600 }}>
          Visit the guest website →
        </a>
      </Note>
    </LoginLayout>
  );
}

export default Login;

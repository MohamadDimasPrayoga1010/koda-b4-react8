import Form from "../components/Form";
import { AuthContext } from "./AuthContext";
import imageBg from "/Login-pana.svg";

const Login = () => {
  return (
    <AuthContext.Consumer>
      {(forms) => (
        <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600">
          <div className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-16 flex flex-col justify-center relative overflow-hidden lg:rounded-br-[100px] min-h-[40vh] lg:min-h-screen">
            <div className="flex-1 flex items-center justify-center z-10 py-8 lg:py-0">
              <img
                src={imageBg}
                alt="image-login"
                className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[450px] h-auto object-contain"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-6 sm:p-8 lg:p-16 flex items-center justify-center lg:rounded-tl-[100px] min-h-[60vh] lg:min-h-screen">
            <div className="w-full max-w-md">
              <Form forms={forms} />
            </div>
          </div>
        </div>
      )}
    </AuthContext.Consumer>
  );
};

export default Login;

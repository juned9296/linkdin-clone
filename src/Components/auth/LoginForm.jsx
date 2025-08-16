import { useState } from "react";
import { Loader } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginForm = ({ loginType }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulating an API call
    setTimeout(() => {
      console.log({ email, password }); // This simulates logging in
      setLoading(false); // Hide loader

      // Redirect based on login type
      if (loginType === "recruiter") {
        navigate("/recruiter-home"); // Redirect to recruiter homepage
      } else {
        navigate("/engineer-home"); // Redirect to engineer homepage
      }
    }, 1000);
  };

  return (
    <form
      onSubmit={handleLogin}
      className="space-y-6 w-full max-w-lg p-8 rounded-lg shadow-lg"
      style={{
        backgroundColor: "var(--bg-color)",
        color: "var(--text-color)",
        fontFamily: "var(--primary-font, 'Poppins', sans-serif)",
      }}
    >
      <h2
        className="text-3xl font-bold mb-4 text-center"
        style={{
          color: "var(--primary-color)",
          fontFamily: "var(--heading-font, 'Satisfy', cursive)",
        }}
      >
        Welcome Back {loginType === "student" ? "Student" : "Teacher"}
      </h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="input input-bordered w-full p-3 rounded-lg"
        style={{
          backgroundColor: "var(--input-bg-color)",
          color: "var(--input-text-color)",
        }}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="input input-bordered w-full p-3 rounded-lg"
        style={{
          backgroundColor: "var(--input-bg-color)",
          color: "var(--input-text-color)",
        }}
        required
      />

      <button
        type="submit"
        className="w-full p-3 rounded-lg transition-all flex items-center justify-center"
        style={{
          backgroundColor: "var(--primary-color)",
          color: "var(--button-text-color, white)",
          fontFamily: "var(--primary-font, 'Poppins', sans-serif)",
        }}
        onMouseOver={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = "var(--hover-color)";
          }
        }}
        onMouseOut={(e) => {
          if (!loading) {
            e.target.style.backgroundColor = "var(--primary-color)";
          }
        }}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader className="animate-spin text-white" style={{ marginRight: '8px' }} />
            Loading...
          </div>
        ) : (
          "Login"
        )}
      </button>
    </form>
  );
};

export default LoginForm;

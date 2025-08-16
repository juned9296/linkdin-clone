import { useState } from "react";
// Backend-related imports (commented out but retained)
// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { axiosInstance } from "../../lib/axios.js";
// import { toast } from "react-hot-toast";
import { Loader } from "lucide-react";

const SignUpForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Backend-related logic (commented out but retained)
  // const queryClient = useQueryClient();

  // const { mutate: signUpMutation, isLoading } = useMutation({
  //   mutationFn: async (data) => {
  //     const res = await axiosInstance.post("/auth/signup", data);
  //     return res.data;
  //   },
  //   onSuccess: () => {
  //     toast.success("Account created successfully");
  //     queryClient.invalidateQueries({ queryKey: ["authUser"] });
  //   },
  //   onError: (err) => {
  //     toast.error(err.response.data.message || "Something went wrong");
  //   },
  // });

  const handleSignUp = (e) => {
    e.preventDefault();
    // Temporarily disable the mutation for frontend testing
    // signUpMutation({ name, username, email, password });
    console.log({ name, username, email, password });
  };

  return (
    <form
      onSubmit={handleSignUp}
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
        Register in IETE
      </h2>

      <input
        type="text"
        placeholder="Full name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input input-bordered w-full p-3 rounded-lg"
        style={{
          backgroundColor: "var(--input-bg-color)", 
          color: "var(--input-text-color)", 
        }}
        required
      />

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input input-bordered w-full p-3 rounded-lg"
        style={{
          backgroundColor: "var(--input-bg-color)",
          color: "var(--input-text-color)", 
        }}
        required
      />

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
        placeholder="Password (6+ characters)"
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
        className="w-full p-3 rounded-lg transition-all"
        style={{
          backgroundColor: "var(--primary-color)", 
          color: "var(--button-text-color, white)",
          fontFamily: "var(--primary-font, 'Poppins', sans-serif)", 
        }}
        onMouseOver={(e) =>
          (e.target.style.backgroundColor = "var(--hover-color)") 
        }
        onMouseOut={(e) =>
          (e.target.style.backgroundColor = "var(--primary-color)") 
        }
      >
        {false ? <Loader className="size-5 animate-spin" /> : "Agree & Join"}
      </button>
    </form>
  );
};

export default SignUpForm;

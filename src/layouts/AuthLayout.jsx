import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-40 mix-blend-luminosity" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCWlJ_tYiR9pGuVwfszU4xWOevmMS6_S74E3psXl3POoMfdhTxGk8mZ3SF8xfVGLG3anVyOe5zoa0LoqTwW5_Wwk_xngmuMk-QqXsQCRbGEJ5Z0S9iWGuAZT06dupWftvlHPKJFqVcYUdP7jejHJAHYon4QgXa2ABjQ6VdK03njMung09PENg4mom_FbilSSeVyaPzz3dvYqdWRW9Kum2ooevewohbP_SBuo7RgdTmeUFCFvVqhWSzvxQ')" }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10"></div>
      </div>
      <main className="relative z-20 flex flex-col items-center justify-center w-full max-w-md px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;

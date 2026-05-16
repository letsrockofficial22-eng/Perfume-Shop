import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Container } from "../components/Container";
import { Button } from "../components/Button";

export default function NotFound() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Container className="py-16">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
          <div className="text-6xl font-black text-white">404</div>
          <div className="mt-2 text-xl font-black text-white">Page not found</div>
          <p className="mt-2 text-sm text-white/70">
            The page you’re trying to reach doesn’t exist.
          </p>
          <Link to="/" className="mt-6 inline-block">
            <Button variant="secondary">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Button>
          </Link>
        </div>
      </Container>
    </motion.main>
  );
}

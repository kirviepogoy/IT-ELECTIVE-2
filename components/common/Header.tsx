import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export function Header() {
  return (
@@ -16,14 +17,15 @@
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/blog">Blogs</Link></li>
            </ul>
          </nav>
          {/* Buttons */}
          <div className="flex items-center gap-4">
            <p>Dark/Light</p>
            <ThemeToggle />
            <Button>Contact</Button>
          </div>
        </div>
      </div>
    </header>
  )
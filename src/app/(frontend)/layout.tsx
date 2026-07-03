import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { AuthProvider } from '@/context/AuthContext'
import { CommentProvider } from '@/context/CommentContext'
import { ContactProvider } from '@/context/ContactContext'

export default function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AuthProvider>
      <ContactProvider>
        <CommentProvider>
          <Navbar />
          <main className="min-h-screen pt-16">
            {children}
          </main>
          <Footer />
        </CommentProvider>
      </ContactProvider>
    </AuthProvider>
  )
}

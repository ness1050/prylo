import Header from './Header';
import Body from './Body';
import Footer from './Footer';
export default function Layout() {
  return <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4">
    <Header />
    <Body />
    <Footer />
  </div>;
}

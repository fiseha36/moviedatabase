import { useEffect, useState } from "react";
import logo from "../../assets/ImagesForInitialUse/image/logo.png";
import { Link } from "react-router-dom";
import { Search, Bell, User, ChevronDown } from "lucide-react";
import styles from "./Header.module.css";

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Logo */}
        <img className={styles.logo} src={logo} alt="logo" />

        {/* Nav */}
        <nav className={styles.nav}>
          <Link className={styles.navLink} to="/">
            Home
          </Link>
          <Link className={styles.navLink} to="/">
            TV Shows
          </Link>
          <Link className={styles.navLink} to="/">
            Movies
          </Link>
          <Link className={styles.navLink} to="/">
            New & Popular
          </Link>
          <Link className={styles.navLink} to="/">
            My List
          </Link>
        </nav>

        {/* Right side */}
        <div className={styles.rightSection}>
          {/* Search */}
          <div className={styles.searchContainer}>
            
            {/* Search Section */}
            <div
              className={`${styles.searchContainer} ${isSearchOpen ? styles.active : ""}`}
            >
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className={styles.iconButton}
              >
                <Search size={20} />
              </button>

              <input
                className={`${styles.searchInput} ${isSearchOpen ? styles.open : ""}`}
                placeholder="Titles, people, genres"
                autoFocus={isSearchOpen} /* Automatically focus when it opens */
              />
            </div>
          </div>

          {/* Bell */}
          <button className={styles.iconButton}>
            <Bell size={20} />
            <span className={styles.notificationiconBudge}>4</span>
          </button>
          {/* Profile */}
          <div className={styles.profileContainer}>
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className={styles.profileButton}
            >
              <User size={20} />
              <ChevronDown size={18} />
            </button>

            {isProfileOpen && (
              <div className={styles.profileMenu}>
                <Link className={styles.profileMenuItem}>Account</Link>
                <Link className={styles.profileMenuItem}>Help</Link>
                <hr className={styles.divider} />
                {localStorage.getItem("token") ? (
                  <Link
                    className={styles.profileMenuItem}
                    to="/"
                    onClick={() => {
                      localStorage.removeItem("token");
                      localStorage.removeItem("user");
                      window.location.reload();
                    }}
                  >
                    Sign Out
                  </Link>
                ) : (
                  <Link className={styles.profileMenuItem} to="/login">
                    Sign In
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

// import { useEffect, useState } from "react";
// import logo from "../../assets/ImagesForInitialUse/image/logo.png";
// import { Link } from "react-router-dom";
// import { Search, Bell, User, ChevronDown } from "lucide-react";
// import styles from "./header.module.css";

// function Header() {
//   const [isSearchOpen, setIsSearchOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
//       <div className={styles.container}>
//         {/* logo */}
//         <img className={styles.logo} src={logo} alt="logo" />

//         {/* nav */}
//         <nav className={styles.nav}>
//           <Link className={styles.navLink} to="/">
//             Home
//           </Link>
//           <Link className={styles.navLink} to="/">
//             TV Shows
//           </Link>
//           <Link className={styles.navLink} to="/">
//             Movies
//           </Link>
//           <Link className={styles.navLink} to="/">
//             New & Popular
//           </Link>
//           <Link className={styles.navLink} to="/">
//             My List
//           </Link>
//           <Link className={styles.navLink} to="/">
//             Browse by Language
//           </Link>
//         </nav>

//         {/* right section */}
//         <div className={styles.rightSection}>
//           {/* search */}
//           <div className={styles.searchContainer}>
//             <button
//               onClick={() => setIsSearchOpen(!isSearchOpen)}
//               className={styles.searchButton}
//             >
//               <Search size={20} />
//             </button>

//             {isSearchOpen && (
//               <input
//                 type="text"
//                 placeholder="movie title"
//                 className={styles.searchInput}
//               />
//             )}
//           </div>

//           {/* notifications */}
//           <button className={styles.iconButton}>
//             <Bell size={20} />
//             <span className={styles.notificationiconBudge}>4</span>
//           </button>

//           {/* profile */}
//           <div className={styles.profileContainer}>
//             <button
//               onClick={() => setIsProfileOpen(!isProfileOpen)}
//               className={styles.profileButton}
//             >
//               <div className={styles.profileAvatar}>
//                 <User size={20} />
//               </div>
//               <ChevronDown size={20} />
//             </button>

//             {isProfileOpen && (
//               <div className={styles.profileMenu}>
//                 <Link className={styles.profileMenuItem}>Account</Link>
//                 <Link className={styles.profileMenuItem}>Help Center</Link>
//                 <hr className={styles.profileMenuDivider} />
//                 <Link className={styles.profileMenuItem}>Sign Out</Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }

// export default Header;

// ********************************
// ********************************

// import {useEffect, useState} from 'react'
// import logo from "../../assets/ImagesForInitialUse/image/logo.png"
// import{Link} from "react-router-dom"
// import{Search,Bell,User,ChevronDown} from "lucide-react"
// import styles from "./header.module.css"
//  function Header() {
//     const [isSearchOpen, setIsSearchOpen]=useState(false)
//     const [isProfileOpen, setIsProfileOpen]=useState(false)

//     // blur
//     const [isScrolled, setIsScrolled]=usestate(false)
//     useEffect(()=>{
//         const handleScroll=()=>{
//             if(window.scrollY>50){
//                 setIsScrolled(true)
//             }else{
//                 setIsScrolled(false)
//             }
//         }
//         window.addEventListener('scroll', handleScroll);
//         return()=>window.removeEventListener('scroll',handleScroll)
//     },[])

//     // useEffect(()=>{
//     //     //code
//     //     return()=>{
//     //     //cleanup code
//     //     }
//     // })

//   return (
//     <header className={`${styles.header} ${isScrolled? styles.scrolled:""}`}>
//       <div className={styles.container}>
//         {/* logo */}
//         <img className={styles.logo} src={logo} alt="" />
//         {/* navigation links */}
//         <nav className={stcyles.nav}>
//           <Link className={stcyles.nav} hcref="">
//             Home
//           </Link>
//           <Link className={styles.navLink} href="">
//             Tv Shows
//           </Link>
//           <Link className={styles.navLink} href="">
//             Movies
//           </Link>
//           <Link className={styles.navLink} href="">
//             New & Popular
//           </Link>
//           <Link className={styles.navLink} href="">
//             My List
//           </Link>
//           <Link className={styles.navLink} href="">
//             Browse by Language
//           </Link>
//         </nav>
//         c{/* right side section */}
//         <div className={styles.rightSection}>
//           {/* search */}

//           <div className={styles.searchContainer}>
//             <button onClick={()=>setIsSearchOpen(!isSearchOpen)}  className={styles.searchButton}>
//               <search size={20} />
//             </button>
//          {
//          isSearchOpen &&(
//            < input type="text" placeholder="movie title" className{style.searchInput}/>
//         )
//          }

//           </div>
//           {/* notification */}

//           <button className={styles.iconButton}>
//             {/* notification icon */}
//             <Bell size={20} />

//             <span className={styles.notificationiconBudge}>4</span>
//           </button>

//           {/* profile */}
//           <div className={styles.profileContainer}>

//             <button
//             onClick=(()=>setIsProfileOpen(!isProfileOpen))
//             className={styles.profileButton}>
//               {/* user icon */}
//               <div className={styles.profileAvatar}>
//                 <User size={20} />
//               </div>
//               <ChevronDown size={20} />

//               {/* dropdown icon */}
//             </button>
//             {
//                 isProfileOpen&&(
//                     <div className={styles.profileMenu}>
//                         <Link className={styles.profileMenuIte}>Account</Link>
//                         <Link className={styles.profileMenuItem}>Help Center</Link>
//                         <hr  className={style,profileDivider}  />
//                         <Link className={styles.profileMenuItem}>Sign Out</Link>
//                     </div>
//                 )
//             }
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
// export default Header;

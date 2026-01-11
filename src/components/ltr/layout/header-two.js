
"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { getPublicSubCategoryApi } from '@/services/apis/subCategoryApi';
import { getPublicCategoryApi } from '@/services/apis/categoryAPi';
const HomeLinks = [
    { href: '/', text: 'Home – Layout 1', badge: 'NEW' },
    { href: '/about', text: 'About Us' },
    { href: '/contact', text: 'Contact' },

];
const HeaderTwo = () => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [tags, setTags] = useState([]);

    const path = usePathname()

    const fetchCategoriesTopic = async () => {
        try {
            const res = await getPublicCategoryApi();
            if (res?.success && Array.isArray(res.data)) {
                setCategories(res.data);
            }
        } catch (error) {
            console.error("Category fetch failed", error);
        }
    };

    const fetchTags = async () => {
        try {
            const res = await getPublicSubCategoryApi();
            if (res?.success && Array.isArray(res.data)) {
                setTags(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch tags", error);
        }
    };

    // ONLY displayable categories
    const displayCategories = categories
        .filter(cat => cat.isDisplay == true);

    useEffect(() => {
        fetchCategoriesTopic();
        fetchTags();
    }, []);
    useEffect(() => {
        const fullSkinSearch = () => {
            let wHeight = window.innerHeight;
            // Search bar middle alignment
            const fullscreenSearchform = document.getElementById('fullscreen-searchform');
            fullscreenSearchform.style.top = `${wHeight / 2}px`;
            // Reform search bar on window resize
            window.addEventListener('resize', () => {
                wHeight = window.innerHeight;
                fullscreenSearchform.style.top = `${wHeight / 2}px`;
            });
        };

        fullSkinSearch(); // Call the function once the component is mounted

        // Cleanup function if needed
        return () => {
            // Remove event listeners or perform cleanup if required
        };
    }, []);

    const handleSearchButtonClick = () => {
        setIsSearchOpen(!isSearchOpen);
        console.log(isSearchOpen ? 'Closed Search' : 'Open Search, Search Centered');
    };

    const handleCloseButtonClick = () => {
        setIsSearchOpen(false);
        console.log('Closed Search');
    };
    return (
        <header>
            {/* START HEADER TOP SECTION */}
            <div className="header-top">
                <div className="container">
                    <div className="row">
                        <div className="col">
                            {/* Start top left menu */}
                            <div className="d-flex top-left-menu">
                                <ul className="align-items-center d-flex flex-wrap">
                                    <li>
                                        {/* Start header social */}
                                        <div className="header-social">
                                            <ul className="align-items-center d-flex gap-2">
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-facebook-f" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-twitter" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-vk" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-instagram" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-youtube" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href="#">
                                                        <i className="fab fa-vimeo-v" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        {/* End of /. header social */}
                                    </li>
                                    <li className="d-none d-sm-block">
                                        <Link href="#">Contact</Link>
                                    </li>
                                    <li className="d-none d-sm-block">
                                        <Link href="#">Donation</Link>
                                    </li>
                                </ul>
                            </div>
                            {/* End of /. top left menu */}
                        </div>
                        {/* Start header top right menu */}
                        <div className="col-auto ms-auto">
                            <div className="header-right-menu">
                                <ul className="d-flex justify-content-end">
                                    <li className="d-md-block d-none">
                                        Currency:{" "}
                                        <Link href="#" className="fw-bold">
                                            USD
                                        </Link>
                                    </li>
                                    <li className="d-md-block d-none">
                                        Wishlist:{" "}
                                        <Link href="#" className="fw-bold">
                                            12
                                        </Link>
                                    </li>
                                    <li>
                                        {" "}
                                        <Link href="#">
                                            <i className="fa fa-lock" /> Sign Up{" "}
                                        </Link>
                                        <span className="fw-bold">or</span>
                                        <Link href="#"> Login</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>{" "}
                        {/* end of /. header top right menu */}
                    </div>{" "}
                    {/* end of /. row */}
                </div>{" "}
                {/* end of /. container */}
            </div>
            {/* END OF /. HEADER TOP SECTION */}
            {/* START MIDDLE SECTION */}
            <div className="d-md-block d-none header-mid">
                <div className="container">
                    <div className="align-items-center row">
                        <div className="col-sm-4">
                            <Link href="/">
                                <img
                                    src="assets/images/logo.png"
                                    className="img-fluid header-logo header-logo_dark"
                                    alt=""
                                />
                                <img
                                    src="assets/images/logo-white.png"
                                    className="img-fluid header-logo_white"
                                    alt=""
                                />
                            </Link>
                        </div>
                        <div className="col-sm-8">
                            <Link href="#">
                                <img
                                    src="assets/images/add728x90-1.jpg"
                                    className="img-fluid"
                                    alt=""
                                />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* END OF /. MIDDLE SECTION */}
            {/* START NAVIGATION */}
            {/* START NAVIGATION */}
            {/* START NAVIGATION */}
            {/* START NAVIGATION */}
            <nav className="custom-navbar navbar navbar-expand-lg sticky-top flex-column no-logo no-logo">
                {/* Start Fullscreen Search */}
                <div className={`fullscreen-search-overlay ${isSearchOpen ? 'fullscreen-search-overlay-show' : ''}`} >
                    <Link
                        href="#"
                        className="fullscreen-close"
                        onClick={handleCloseButtonClick}
                        id="fullscreen-close-button"
                    >
                        <i className="ti ti-close" />
                    </Link>
                    <div id="fullscreen-search-wrapper">
                        <form method="get" id="fullscreen-searchform">
                            <input
                                type="text"
                                defaultValue=""
                                placeholder="Type keyword(s) here"
                                id="fullscreen-search-input"
                            />
                            <i className="ti ti-search fullscreen-search-icon">
                                <input value="" type="submit" />
                            </i>
                        </form>
                    </div>
                </div>
                {/* /. End Fullscreen Search */}
                <div className="container position-relative">
                    {/* Start Navbar Brand*/}
                    <Link className="navbar-brand d-md-none" href="/">
                        {/* <img class="logo-dark" src="assets/images/logo.png" alt=""> */}
                        <img
                            src="assets/images/logo.png"
                            className="header-logo_dark"
                            alt=""
                        />
                        <img
                            src="assets/images/logo-white.png"
                            className="header-logo_white"
                            alt=""
                        />
                    </Link>
                    {/* End Navbar Brand*/}
                    {/* Start Search Button */}
                    <button
                        type="button"
                        className="btn btn-search_two  ms-auto ms-md-0 d-lg-none"
                        onClick={handleSearchButtonClick}
                    >
                        <i className="fa fa-search" />
                    </button>
                    {/* End Search Button */}
                    {/* Start Navbar Toggler Buton */}
                    <button
                        className="navbar-toggler ms-1"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        {" "}
                        <span className="navbar-toggler-icon" />
                    </button>
                    {/* End Navbar Toggler Buton */}
                    <div className={`collapse navbar-collapse`} id="navbarSupportedContent">
                        {/* Start Navbar Collapse Header */}
                        <div className="align-items-center border-bottom d-flex d-lg-none  justify-content-between mb-3 navbar-collapse__header pb-3">
                            {/* Start Brand Logo For Mobile */}
                            <div className="collapse-brand flex-shrink-0">
                                <Link href="/">
                                    <img
                                        src="assets/images/logo.png"
                                        className="header-logo_dark"
                                        alt=""
                                    />
                                </Link>
                                <Link href="/">
                                    <img
                                        src="assets/images/logo-white.png"
                                        className="header-logo_white"
                                        alt=""
                                    />
                                </Link>
                            </div>
                            {/* End Brand Logo For Mobile */}
                            {/* Start Collapse Close Button */}
                            <div className="flex-grow-1 ms-3 text-end">
                                <button
                                    type="button"
                                    className="bg-transparent border-0 collapse-close p-0 position-relative"
                                    data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"
                                >
                                    <span /> <span />
                                </button>
                            </div>
                            {/* End Collapse Close Button */}
                        </div>
                        {/* End Navbar Collapse Header */}
                        <ul className="navbar-nav">
                                <li className="nav-item dropdown">
                                    <Link className="nav-link" href="#" id="dropdownMenuButton1">
                                        Home
                                    </Link>
                                    {/* <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">

                                        {HomeLinks.slice(0, 9).map((link, index) => (
                                            <li key={index}>
                                                <Link className={`dropdown-item ${path === link.href ? 'active' : ''}`} href={link.href}>
                                                    {link.text} {link.badge && <span className="menu-badge">{link.badge}</span>}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul> */}
                                </li>
                                <li className="nav-item dropdown mega-menu-content d-none d-lg-block">
                                    <Link
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        id="dropdownMenuButton2"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        Categories
                                    </Link>

                                    <ul
                                        className="dropdown-menu mega-menu p-3 megamenu-content"
                                        aria-labelledby="dropdownMenuButton2"
                                    >
                                        <li>
                                            <div className="row">

                                                {displayCategories.map((category) => {
                                                    const subCategories = tags.filter(
                                                        (tag) => tag.categoryId._id === category._id
                                                    );

                                                    return (
                                                        <div className="col-menu col-md-3" key={category._id}>
                                                            <h6 className="title">{category.categoryName}</h6>

                                                            <div className="content">
                                                                <ul className="menu-col">
                                                                    {subCategories.length > 0 ? (
                                                                        subCategories.map((sub) => (
                                                                            <li key={sub._id}>
                                                                                <Link href={`/${categories.slug}`}>
                                                                                    {sub.subCategoryName}
                                                                                </Link>
                                                                            </li>
                                                                        ))
                                                                    ) : (
                                                                        <li className="text-muted small">
                                                                            No subcategories
                                                                        </li>
                                                                    )}
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    );
                                                })}

                                            </div>
                                        </li>
                                    </ul>
                                </li>

                                <li className="nav-item dropdown mega-menu-content d-none d-lg-block" >
                                    <Link className="nav-link dropdown-toggle" href="#" id="dropdownMenuButton3" data-bs-toggle="dropdown" aria-expanded="false">
                                        Video
                                    </Link>
                                    {/* Mega Menu */}
                                    <ul className="dropdown-menu mega-menu p-3 megamenu-content" aria-labelledby="dropdownMenuButton3">
                                        <li className="g-3 row">
                                            <div className="col-menu-video col-md-3">
                                                <Link className="video-nav-item" href="#">
                                                    <div className="img-wrapper">
                                                        <img
                                                            src="assets/images/gallery-235x160-1.jpg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className="link-icon">
                                                            <i className="ti ti-video-camera" />
                                                        </div>
                                                    </div>
                                                    <h4>
                                                        It is a long established fact that a reader will be.{" "}
                                                    </h4>
                                                </Link>
                                            </div>
                                            {/* end col-3 */}
                                            <div className="col-menu-video col-md-3">
                                                <Link className="video-nav-item" href="#" >
                                                    <div className="img-wrapper">
                                                        <img
                                                            src="assets/images/gallery-235x160-2.jpg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className="link-icon">
                                                            <i className="ti ti-video-camera" />
                                                        </div>
                                                    </div>
                                                    <h4>
                                                        It is a long established fact that a reader will be.{" "}
                                                    </h4>
                                                </Link>
                                            </div>
                                            {/* end col-3 */}
                                            <div className="col-menu-video col-md-3">
                                                <Link className="video-nav-item" href="#">
                                                    <div className="img-wrapper">
                                                        <img
                                                            src="assets/images/gallery-235x160-3.jpg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className="link-icon">
                                                            <i className="ti ti-video-camera" />
                                                        </div>
                                                    </div>
                                                    <h4>
                                                        It is a long established fact that a reader will be.{" "}
                                                    </h4>
                                                </Link>
                                            </div>
                                            <div className="col-menu-video col-md-3">
                                                <Link className="video-nav-item" href="#">
                                                    <div className="img-wrapper">
                                                        <img
                                                            src="assets/images/gallery-235x160-4.jpg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className="link-icon">
                                                            <i className="ti ti-video-camera" />
                                                        </div>
                                                    </div>
                                                    <h4>
                                                        It is a long established fact that a reader will be.{" "}
                                                    </h4>
                                                </Link>
                                            </div>
                                            {/* end col-3 */}
                                            <div className="col-menu-video col-md-3">
                                                <Link className="video-nav-item" href="#">
                                                    <div className="img-wrapper">
                                                        <img
                                                            src="assets/images/gallery-235x160-5.jpg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className="link-icon">
                                                            <i className="ti ti-video-camera" />
                                                        </div>
                                                    </div>
                                                    <h4>
                                                        It is a long established fact that a reader will be.{" "}
                                                    </h4>
                                                </Link>
                                            </div>
                                            {/* end col-3 */}
                                        </li>
                                    </ul>
                                </li>

                                {HomeLinks.slice(1, 3).map((link, index) => (
                                    <li key={index} className="nav-item">
                                        <Link className={`nav-link ${path === link.href ? 'active' : ''}`} href={link.href}>
                                            {link.text} {link.badge && <span className="menu-badge">{link.badge}</span>}
                                        </Link>
                                    </li>
                                ))}

                            </ul>
                    </div>
                    <div className="w-100 w-lg-auto d-none d-lg-flex">
                        {/* Start Search Button */}
                        <div className='d-flex align-items-center'>
                            <button type="button" className="btn btn-search_two ms-auto" onClick={handleSearchButtonClick} >

                                <i className="fa fa-search fa-lg" />
                            </button>



                        </div>
                        {/* End Search Button */}
                    </div>
                    {/* End Color Change Button */}
                </div>
            </nav>
            {/* END OF/. NAVIGATION */}
            {/* END OF/. NAVIGATION */}
            {/* END OF/. NAVIGATION */}
            {/* END OF/. NAVIGATION */}
        </header>
    );
};

export default HeaderTwo;
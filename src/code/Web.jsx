import React from "react";
import 'bootstrap/dist/css/bootstrap.css';
import { Button, Container, Nav, Navbar} from "react-bootstrap";
import "./Web.css";
import Carousel from "react-bootstrap/Carousel";

const Web = () => {
    
    return (
        <>
            {/* https://htmldemo.net/lukas/lukas/index.html */}

            {/* navbar  */}
            <div className="w-100">
                <Navbar bg="light" fixed="top">
                    <Container className="d-flex flex-wrap">
                        {/* <Stack direction="horizontal" gap={3} className="d-flex justify-content-between"> */}
                        <div className="p-2">
                            <Navbar.Brand href="">
                                <img src="https://htmldemo.net/lukas/lukas/assets/img/logo.png"></img>
                            </Navbar.Brand>
                        </div>
                        <div className="subnav p-2 ms-auto">
                            <Nav className="me-auto" class="d-flex flex-wrap justify-content-end">
                                <Nav.Link href="" className="ms-auto">
                                    Home
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    About
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    Shop
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    Blog
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    Gallary
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    Pages
                                </Nav.Link>
                                <Nav.Link href="" className="ms-auto">
                                    Contact
                                </Nav.Link>
                            </Nav>
                        </div>
                        <div className="ms-auto">
                            <ul className="navlink">
                                <li>
                                    <Nav.Link href="" className="p-2 ms-auto ">
                                        Login
                                    </Nav.Link>
                                </li>
                                <div className="vr" />
                                <li>
                                    <Nav.Link href="" className="p-2 ms-auto">
                                        Register
                                    </Nav.Link>
                                </li>
                            </ul>
                        </div>
                        {/* </Stack> */}
                    </Container>
                </Navbar>
            </div>
            {/* navbar end  */}

            {/* hero  */}
            <div>
                <Carousel>
                    <Carousel.Item>
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/slider/slider-1.jpg" width={1800} className="hero0" />
                        <Carousel.Caption>
                            <div className="hero">
                                <p className="herotext">
                                    <h3>NEW TECHNOLOGY & BUILD</h3>
                                    <h2>
                                        WHEELS TIRES <br /> COLLECTIONS
                                    </h2>
                                    
                                    <Button variant="outline-light" className="rounded-pill px-4">SHOP NOW</Button>
                                </p>
                            </div>
                            {/* <h3>First slide label</h3>
                            <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/slider/slider-2.jpg" width={1800} className="hero0" />
                        <Carousel.Caption>
                            <div className="hero">
                                <p className="herotext">
                                    <h3>NEW TECHNOLOGY & BUILD</h3>
                                    <h2>
                                        WHEELS TIRES <br /> COLLECTIONS
                                    </h2>
                                    <Button variant="outline-light" className="rounded-pill px-4">SHOP NOW</Button>
                                </p>
                            </div>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </div>
            {/* hero end  */}

            {/* 3 box car  */}
            <div className="w-100">
                <div className="boox d-flex flex-wrap justify-content-around ">
                    <div className="boxs1">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/banner/banner-1.jpg" alt="" width={390} />
                    </div>
                    <div className="boxs2">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/banner/banner-2.jpg" alt="" width={390} />
                    </div>
                    <div className="boxs3">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/banner/banner-3.jpg" alt="" width={390} />
                    </div>
                </div>
            </div>
            {/* box end  */}

            {/* icon box  */}
            <div className="w-100">
                <div className="desing d-flex flex-wrap justify-content-center my-4">
                    <div className="inline p-2 d-flex flex-wrap  mx-2">
                        <icon className="d-flex flex-wrap align-items-center">
                            <img src="https://htmldemo.net/lukas/lukas/assets/img/icons/icon-1.png" alt="" className="pe-1" />
                        </icon>
                        <par>
                            <h4>Free Home Delivery</h4>
                            <p>Provide free home delivery for all product over $100</p>
                        </par>
                    </div>
                    <div className="vr vr1" ></div>
                    <div className="inline2 p-2 d-flex flex-wrap mx-2">
                        <icon className="d-flex flex-wrap align-items-center">
                            <img src="https://htmldemo.net/lukas/lukas/assets/img/icons/icon-2.png" alt="" />
                        </icon>
                        <par>
                            <h4>Quality Products</h4>
                            <p>We ensure our product quality all times</p>
                        </par>
                    </div>
                    <div className="vr"></div>
                    <div className="inline p-2 d-flex flex-wrap mx-2">
                        <icon className="d-flex flex-wrap align-items-center">
                            <img src="https://htmldemo.net/lukas/lukas/assets/img/icons/icon-3.png" alt="" className="pe-1" />
                        </icon>
                        <par>
                            <h4>Online Support</h4>
                            <p>To satisfy our customer we try to give support online</p>
                        </par>
                    </div>
                </div>
            </div>
            {/* icon end  */}

            {/* machin box */}
            <div className="w-100">
                <div className="selling">
                    <div className="sell d-flex flex-wrap justify-content-center ms-auto">
                        <div className="title d-flex align-items-center">
                            <h1 className="mt-4">Best Seller</h1>
                            <center className="mb-4 text-muted">
                                <p>All best seller product are now available for you and your can buy this product <br /> from here any time any where so sop now</p>
                            </center>
                        </div>
                    </div>
                    <div className="boxpro">
                        <div className="d-flex flex-wrap gap-3 justify-content-center">
                            <div className="box1 d-flex justify-content-center">
                                <div className="a rounded-4">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-2.png" alt="" />
                                    <p>Auto Clutch &amp; Brake</p>
                                    <price><strong>price :</strong> $1800 </price>

                                </div>
                            </div>
                            <div className="box1 d-flex justify-content-center">
                                <div className="a rounded-4">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-4.png" alt="" />
                                    <p>Leather Steering Wheel</p>
                                    <price><strong>price :</strong> $1800 </price>

                                </div>
                            </div>
                            <div className="box1 d-flex justify-content-center">
                                <div className="a rounded-4">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-5.png" alt="" />
                                    <p>Hanging 4K Camera</p>
                                    <price><strong>price :</strong> $1800 </price>

                                </div>
                            </div>
                            <div className="box1 d-flex justify-content-center">
                                <div className="a rounded-4">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-1.png" alt="" />
                                    <p>17 inch Rims 8 Lug</p>
                                    <price><strong>price :</strong> $1800 </price>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* machin box end  */}

            {/* shop  */}
            <div className="w-100">
                <Container className="seravis my-5">
                    <div className="title d-flex flex-warp align-items-center  ml-5 justify-content-center">
                        <div className="tty align-items-center mt-4">
                            <h1>ALL KINDS OF PARTS THAT YOU </h1>
                            <h1> NEED CAN FIND HERE</h1>
                            <button type="button" class="btn btn-warning rounded-pill px-4 mt-2 fw-bold">SHOP NOW</button>
                        </div>
                    </div>
                    <div className="car d-flex justify-content-center my-5">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/bg/bg-car.png" alt="" />
                    </div>
                </Container>
            </div>
            {/* shop end  */}

            {/* two car  */}
            <div className="w-100">
                <div className="cc d-flex flex-warp justify-content-center gap-5">
                    <digap-5v className="bb d-flex justify-content-center">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/banner/banner-5.jpg" alt="" width={550} />
                    </digap-5v>
                    <div className="bb d-flex justify-content-center">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/banner/banner-6.jpg" alt="" width={550} />
                    </div>
                </div>
            </div>
            {/* two car end  */}

            {/* product */}
            <div className="w-100">
                <div className="selling">
                    <div className="sell d-flex flex-wrap justify-content-center my-5">
                        <div className="title d-flex align-items-center">
                            <h1 className="my-4">All Of Our Products</h1>
                            <center>
                                <p className="fs-6">All best seller product are now available for you and your can buy <br /> this product from here any time any where so sop now</p>
                            </center>
                        </div>
                    </div>
                    <div className="boxpro">
                        <div className="d-flex flex-wrap gap-3 justify-content-center w-100">
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-7.png" alt="" width={230} />
                                    <p>Auto Clutch &amp; Brake</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-9.png" alt="" width={230} />
                                    <p>Leather Steering Wheel</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-14.png" alt="" width={230} />
                                    <p>Hanging 4K Camera</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-5.png" alt="" width={230} />
                                    <p>17 inch Rims 8 Lug</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center bbh">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-5.png" alt="" width={230} />
                                    <p>17 inch Rims 8 Lug</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="boxpro">
                        <div className="re d-flex flex-wrap gap-3 justify-content-center">
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-12.png" alt="" width={230} />
                                    <p>Auto Clutch &amp; Brake</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-8.png" alt="" width={230} />
                                    <p>Leather Steering Wheel</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-4.png" alt="" width={230} />
                                    <p>Hanging 4K Camera</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-2.png" alt="" width={230} />
                                    <p>17 inch Rims 8 Lug</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                            <div className="box2 d-flex justify-content-center bbh">
                                <div className="a rounded-3">
                                    <img src="https://htmldemo.net/lukas/lukas/assets/img/product/product-4.png" alt="" width={230} />
                                    <p>17 inch Rims 8 Lug</p>
                                    <price><strong>price :</strong> $1800 </price>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* product end  */}

            {/* time bod  */}
            <div className="w-100">
                <div className="im">
                    <div className="up d-flex">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/bg/deal-bg.jpg" alt="" className="imu" width={500} />
                    </div>
                    <div className="downtext d-flex flex-wrap justify-content-around align-items-center ">
                        <div className="do1">
                            <img src="https://htmldemo.net/lukas/lukas/assets/img/extra/wheels.png" alt="" width={300} />
                        </div>
                        <div className="do2 d-flex justify-content-center align-items-center ">
                            <h1>FLASH DEALS</h1>
                            <p>HURRY UP AND GET 25% DISCOUNT</p>
                            <p>
                                <button type="button" class="btn btn-warning rounded-pill px-4 fw-bold">ADD TO CARD</button>
                            </p>
                            <per className="d-flex flex-wrap gap-3 mt-4">
                                <day>00 <br />Day</day>
                                <hours>00 <br />Hours</hours>
                                <minutes>00 <br />Minutes</minutes>
                                <seconds>00 <br />Seconds</seconds>
                            </per>
                        </div>
                    </div>
                </div>
            </div>
            {/* time bod end  */}

            {/* support  */}
            <div className="w-100 ">
                <div className="offer">
                    <div className="cacls w-100">
                        <div className="up2 w-50 d-flex">
                            <img src="https://htmldemo.net/lukas/lukas/assets/img/bg/newsletter-bg.jpg" alt="" className="imu" width={400} />
                        </div>
                        <div className="downtext d-flex flex-wrap justify-content-around align-items-center">
                            <div className="do3 d-flex justify-content-center align-items-center">
                                <h3>SPECIAL OFFER FOR SUBSCRIPTION</h3>
                                <h1>GET INSTANT DISCOUNT FOR MEMBERSHIP</h1>
                                <p>
                                    Subscribe our newsletter and all latest news of our
                                    latest product, promotion and offers
                                </p>
                                <per className="d-flex flex-wrap gap-3 mt-4">
                                    <input type="email" name="" id="" placeholder="Enter The Email Here" className="em p-2 rounded-pill" /><button type="button" class="add btn btn-warning rounded-pill px-4 fw-bold">ADD TO CARD</button>
                                </per>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* support end  */}

            {/* srick  */}
            <div className="w-100 super">
                <div className="imgs d-flex flex-wrap justify-content-around align-items-center">
                    <div className="nau">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/brand-logo/brand-1.png" alt="" />
                    </div>
                    <div className="nau">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/brand-logo/brand-2.png" alt="" />
                    </div>
                    <div className="nau">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/brand-logo/brand-3.png" alt="" className="imuu3" />
                    </div>
                    <div className="nau">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/brand-logo/brand-4.png" alt="" />
                    </div>
                    <div className="nau">
                        <img src="https://htmldemo.net/lukas/lukas/assets/img/brand-logo/brand-5.png" alt="" className="imuu4"/>
                    </div>
                </div>
            </div>
            {/* srick end */}

            {/* footer  */}
            <div className="w-100">
                <footer class="footer-area">

                    <div className="footer-widget-area">
                        <div class="container container-wide">
                            <div class="row mtn-40">

                                <div class="col-lg-3">
                                    <div class="widget-item">
                                        <div class="about-widget">
                                            <img src="https://htmldemo.net/lukas/lukas/assets/img/logo-light.png" alt="" className="mb-4" />
                                            <p>Lukas is the best parts shop for your car
                                                accessories. What kind of parts do you
                                                need you can get here soluta nobis</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-sm-6 col-lg-2">
                                    <div class="widget-item">
                                        <h4 class="widget-title">Information</h4>
                                        <div class="widget-body">
                                            <ul>
                                                <li>Our company</li>
                                                <li>Contact us</li>
                                                <li>Our services</li>
                                                <li>Why We?</li>
                                                <li>Careers</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-sm-6 col-lg-2">
                                    <div class="widget-item">
                                        <h4 class="widget-title">Quicklink</h4>
                                        <div class="widget-body">
                                            <ul>
                                                <li>About</li>
                                                <li>Blog</li>
                                                <li>Shop</li>
                                                <li>Cart</li>
                                                <li>Contact</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-sm-6 col-lg-2">
                                    <div class="widget-item">
                                        <h4 class="widget-title">Support</h4>
                                        <div class="widget-body">
                                            <ul>
                                                <li>Blog</li>
                                                <li>Contact</li>
                                                <li>Return Policy</li>
                                                <li>Online Support</li>
                                                <li>Money Back</li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div class="col-sm-6 col-lg-3">
                                    <div class="widget-item">
                                        <h4 class="widget-title">Store Information</h4>
                                        <div class="widget-body">
                                            <address>
                                                2005 Stokes Isle Apartment. 896, Washington 10010, USA
                                                https://example.com
                                                (+68) 120034509
                                            </address>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    <div class="footer-copyright-area">
                        <div class="container">
                            <div class="row">
                                <div class="col-12 text-center">
                                    <div class="copyright-content">
                                        <p>
                                            © Lukas,
                                            <script>
                                                document.write(new Date().getFullYear())
                                            </script>2025
                                            .
                                            Made With <i class="fa fa-heart text-danger"></i> by  S P
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </footer>
            </div>
            {/* footer end */}

        </>
    );
};

export default Web;
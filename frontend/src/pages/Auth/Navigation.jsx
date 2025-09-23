import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineShopping,
  AiOutlineLogin,
  AiOutlineUserAdd,
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineClose,
} from "react-icons/ai";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Navigation.css";
import { useSelector, useDispatch } from "react-redux";
import { useLogoutMutation } from "../../redux/api/usersApiSlice";
import { logout } from "../../redux/features/auth/authSlice";
import FavoritesCount from "../Products/FavoritesCount";

const Navigation = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [logoutApiCall] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      {/* Mobile Navigation */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-gray-900 text-white">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleMobileMenu}
              className="text-white focus:outline-none"
            >
              {mobileMenuOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>
            <span className="text-lg font-semibold">CustomFIT</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <AiOutlineShoppingCart size={24} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 px-1 py-0 text-xs text-white bg-pink-500 rounded-full">
                  {cartItems.reduce((a, c) => a + c.qty, 0)}
                </span>
              )}
            </Link>
            
            <Link to="/favorite" className="relative">
              <FaHeart size={20} />
              <FavoritesCount />
            </Link>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 " onClick={toggleMobileMenu}>
            <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out">
              <div className="p-4">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xl font-bold">Menu</span>
                  <button onClick={toggleMobileMenu} className="text-white">
                    <AiOutlineClose size={24} />
                  </button>
                </div>

                <nav className="space-y-4">
                  <Link
                    to="/"
                    className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                    onClick={toggleMobileMenu}
                  >
                    <AiOutlineHome size={24} />
                    <span>Home</span>
                  </Link>

                  <Link
                    to="/shop"
                    className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                    onClick={toggleMobileMenu}
                  >
                    <AiOutlineShopping size={24} />
                    <span>Shop</span>
                  </Link>

                  <Link
                    to="/cart"
                    className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                    onClick={toggleMobileMenu}
                  >
                    <AiOutlineShoppingCart size={24} />
                    <span>Cart</span>
                    {cartItems.length > 0 && (
                      <span className="ml-auto px-2 py-1 text-xs text-white bg-pink-500 rounded-full">
                        {cartItems.reduce((a, c) => a + c.qty, 0)}
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/favorite"
                    className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                    onClick={toggleMobileMenu}
                  >
                    <FaHeart size={20} />
                    <span>Favorites</span>
                    <FavoritesCount />
                  </Link>

                  {userInfo ? (
                    <>
                      <div className="border-t border-gray-700 pt-4 mt-4">
                        <div className="flex items-center space-x-3 py-2 px-2">
                          <span className="text-gray-300">Welcome, {userInfo.username}</span>
                        </div>
                        
                        {userInfo.isAdmin && (
                          <>
                            <Link
                              to="/admin/dashboard"
                              className="block py-2 px-2 hover:bg-gray-800 rounded"
                              onClick={toggleMobileMenu}
                            >
                              Dashboard
                            </Link>
                            <Link
                              to="/admin/productlist"
                              className="block py-2 px-2 hover:bg-gray-800 rounded"
                              onClick={toggleMobileMenu}
                            >
                              Products
                            </Link>
                            <Link
                              to="/admin/categorylist"
                              className="block py-2 px-2 hover:bg-gray-800 rounded"
                              onClick={toggleMobileMenu}
                            >
                              Category
                            </Link>
                            <Link
                              to="/admin/orderlist"
                              className="block py-2 px-2 hover:bg-gray-800 rounded"
                              onClick={toggleMobileMenu}
                            >
                              Orders
                            </Link>
                            <Link
                              to="/admin/userlist"
                              className="block py-2 px-2 hover:bg-gray-800 rounded"
                              onClick={toggleMobileMenu}
                            >
                              Users
                            </Link>
                          </>
                        )}
                        
                        <Link
                          to="/profile"
                          className="block py-2 px-2 hover:bg-gray-800 rounded"
                          onClick={toggleMobileMenu}
                        >
                          Profile
                        </Link>
                        
                        <button
                          onClick={() => {
                            logoutHandler();
                            toggleMobileMenu();
                          }}
                          className="block w-full text-left py-2 px-2 hover:bg-gray-800 rounded"
                        >
                          Logout
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="border-t border-gray-700 pt-4 mt-4">
                      <Link
                        to="/login"
                        className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                        onClick={toggleMobileMenu}
                      >
                        <AiOutlineLogin size={24} />
                        <span>Login</span>
                      </Link>
                      <Link
                        to="/register"
                        className="flex items-center space-x-3 py-2 hover:bg-gray-800 rounded px-2"
                        onClick={toggleMobileMenu}
                      >
                        <AiOutlineUserAdd size={24} />
                        <span>Register</span>
                      </Link>
                    </div>
                  )}
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Navigation - Sidebar */}
      <div
        style={{ zIndex: 9999 }}
        className={`${
          showSidebar ? "hidden" : "hidden"
        } md:flex xl:flex lg:flex flex-col justify-between text-white bg-gray-900 w-[4%] hover:w-[15%] h-[100vh] fixed transition-all duration-300`}
        id="navigation-container"
      >
        <div className="flex flex-col justify-center space-y-8 mt-8 px-1">
          <Link
            to="/"
            className="flex items-center justify-start transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group"
          >
            <AiOutlineHome size={24} />
            <span className="hidden nav-item-name text-sm font-medium group-hover:text-white ml-3">Home</span>
          </Link>

          <Link
            to="/shop"
            className="flex items-center justify-start transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group"
          >
            <AiOutlineShopping size={24} />
            <span className="hidden nav-item-name text-sm font-medium group-hover:text-white ml-3">Shop</span>
          </Link>

          <Link to="/cart" className="flex items-center justify-start relative transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group">
            <AiOutlineShoppingCart size={24} />
            <span className="hidden nav-item-name text-sm font-medium group-hover:text-white ml-3">Cart</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 px-1 py-0 text-xs text-white bg-pink-500 rounded-full min-w-[16px] text-center">
                {cartItems.reduce((a, c) => a + c.qty, 0)}
              </span>
            )}
          </Link>

          <Link to="/favorite" className="flex gap-2 items-center justify-start relative transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group">
            <FaHeart size={20} />
            <span className="hidden nav-item-name text-sm font-medium group-hover:text-white"> Favorites</span>
            <FavoritesCount />
          </Link>
        </div>

        <div className="relative px-1">
          {userInfo && (
            <button
              onClick={toggleDropdown}
              className="flex items-center justify-center w-full transition-all duration-300 hover:bg-gray-800 rounded-lg p-2 focus:outline-none group"
            >
              <span className="hidden nav-item-name text-white text-sm font-medium">{userInfo.username}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform duration-300 ${
                  dropdownOpen ? "transform rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={dropdownOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
                />
              </svg>
            </button>
          )}

          {dropdownOpen && userInfo && (
            <ul
              className={`absolute right-0 mt-2 mr-14 space-y-1 bg-white text-gray-600 rounded-lg shadow-lg border border-gray-200 py-2 ${
                !userInfo.isAdmin ? "-top-20" : "-top-80"
              } `}
            >
              {userInfo.isAdmin && (
                <>
                  <li>
                    <Link
                      to="/admin/dashboard"
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/productlist"
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Products
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/categorylist"
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Category
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/orderlist"
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Orders
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/admin/userlist"
                      className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200"
                    >
                      Users
                    </Link>
                  </li>
                </>
              )}

              <li>
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200">
                  Profile
                </Link>
              </li>
              <li>
                <button
                  onClick={logoutHandler}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors duration-200"
                >
                  Logout
                </button>
              </li>
            </ul>
          )}
          {!userInfo && (
            <div className="px-1 space-y-2">
              <Link
                to="/login"
                className="flex items-center justify-start transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group"
              >
                <AiOutlineLogin size={24} />
                <span className="hidden nav-item-name text-sm font-medium group-hover:text-white ml-3">Login</span>
              </Link>
              <Link
                to="/register"
                className="flex items-center justify-start transition-all duration-300 w-[90%] hover:bg-gray-800 rounded-lg p-2 hover:translate-x-2 group"
              >
                <AiOutlineUserAdd size={24} />
                <span className="hidden nav-item-name text-sm font-medium group-hover:text-white ml-3">Register</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Navigation;

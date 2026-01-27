import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./shared/components/Layout/Header";
import Menu from "./shared/components/Layout/Menu";
import Slider from "./shared/components/Layout/Slider";
import Banner from "./shared/components/Layout/Banner";
import Footer from "./shared/components/Layout/Footer";
import store, { persistor } from "./redux-setup/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import routers from "./routers";
function App() {
  return (
    <>
      <BrowserRouter>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <div>
              <Header />
              {/*	Body	*/}
              <div id="body">
                <div className="container">
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-sm-12">
                      <Menu />
                    </div>
                  </div>
                  <div className="row">
                    <div id="main" className="col-lg-8 col-md-12 col-sm-12">
                      {/*	Slider	*/}
                      <Slider />
                      {/*	End Slider	*/}
                      <Routes>
                        {routers.map((item, index) => {
                          return (
                            <Route
                              key={index}
                              path={item.path}
                              element={<item.element />}
                            />
                          );
                        })}
                      </Routes>
                    </div>
                    <Banner />
                  </div>
                </div>
              </div>
              {/*	End Body	*/}
              <Footer />
              {/*	End Footer	*/}
            </div>
          </PersistGate>
        </Provider>
      </BrowserRouter>
    </>
  );
}

export default App;

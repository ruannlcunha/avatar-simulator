import "./container-screen.style.css";

export function ContainerScreen({ children, style }) {

  function renderPortraitScreen() {
    if(window.innerHeight < window.innerWidth) {
      return (
        <div className="portrait-screen">
          <h1>Este jogo funciona apenas na orientação vertical.</h1>
        </div>
      )
    }
  }

  return (
    <>
    {renderPortraitScreen()}
    <div className="container-screen" style={style}>
      {children}
    </div>
    </>
  )
}

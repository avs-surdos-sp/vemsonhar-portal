export default function NotFoundContent() {
  return (
    <>
      <title>404: This page could not be found.</title>
      <style>{'body{margin:0;color:black;background:white}.next-error-h1{border-right:1px solid rgb(0 0 0 / 30%)}@media (prefers-color-scheme:dark){body{color:white;background:black}.next-error-h1{border-right-color:rgb(255 255 255 / 30%)}}'}</style>
      <div
        className="h-screen flex flex-col items-center justify-center text-center"
        style={{ fontFamily: 'system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji"' }}
      >
        <div>
          <h1 className="next-error-h1 inline-block m-[0_20px_0_0] pr-[23px] text-[24px] font-medium align-top leading-[49px]">
            404
          </h1>
          <div className="inline-block">
            <h2 className="m-0 text-[14px] font-normal leading-[49px]">This page could not be found.</h2>
          </div>
        </div>
      </div>
    </>
  )
}

import MailchimpSubscribe from "react-mailchimp-subscribe";
import { Boletin } from "./Boletin";

export const FormularioMailchimp = () => {
  const urlEnvio = `${process.env.REACT_APP_MAILCHIMP_URL}?u=${process.env.REACT_APP_MAILCHIMP_U}&id=${process.env.REACT_APP_MAILCHIMP_ID}`;

  return (
    <>
      <MailchimpSubscribe
        url={urlEnvio}
        render={({ subscribe, status, message }) => (
          <Boletin
            estado={status}
            mensaje={message}
            alValidar={datosFormulario => subscribe(datosFormulario)}
            />
        )}
        />
    </>
  )
}
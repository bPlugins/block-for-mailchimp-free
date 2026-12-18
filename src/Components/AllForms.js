
import FormThree from './Forms/FormThree';
import FormTwo from './Forms/FormTwo';
import FormOne from './Forms/FormOne';
import Default from './Forms/Default';


const templates = {
    default: Default,
    form1: FormOne,
    form2: FormTwo,
    form3: FormThree
}

const AllForms = ({ theme, globalProps, attributes }) => {
    const Form = templates[theme] ?? templates.default;
    return <>
        <Form {...globalProps} attributes={attributes} />
    </>
}
export default AllForms;
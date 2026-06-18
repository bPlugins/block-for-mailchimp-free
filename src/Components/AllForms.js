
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
    const { layout } = attributes;
    const { placement } = layout;

    const Form = placement === 'floating-top' ? templates['form7'] : templates[theme] ?? null;
    return <>
        {Form ? <Form {...globalProps} attributes={attributes} /> : <h2>No Theme Selected</h2>}
    </>
}
export default AllForms;
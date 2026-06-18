import { useEffect } from 'react';
import useWPOptionQuery from '../../../bpl-tools/hooks/useWPOptionQuery';
import useWPAjax from '../../../bpl-tools/hooks/useWPAjax';

const usePremiumInEditor = () => {
    const { data: mcbUtils } = useWPOptionQuery('mcbUtils');
    const { data = null, refetch, isLoading = true } = useWPAjax('mcbPipeChecker', { _wpnonce: mcbUtils?.nonce }, true);
    const isPremium = (!isLoading && data?.isPipe) || false;

    useEffect(() => {
        refetch()
    }, [mcbUtils]);

    return { isPremium, isLoading };
};
export default usePremiumInEditor;
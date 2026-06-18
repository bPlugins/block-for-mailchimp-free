const Addr1 = ({address, setAddress}) => {
    return <input value={address?.addr1} type="text" id="addr1" name="addr1" placeholder="Address 1" onChange={(e) => setAddress({...address, addr1:e.target.value})} />
}
export default Addr1;
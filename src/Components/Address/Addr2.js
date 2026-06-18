const Addr2 = ({address, setAddress}) => {
    return <input value={address?.addr2} type="text" id="addr2" name="addr2" placeholder="Address 2" onChange={(e) => setAddress({...address, addr2:e.target.value})} />
}
export default Addr2;
export function getBuniLink(address, isLp = false) {
    return isLp ? `https://pancakeswap.finance/add/${address}/BNB` 
                : `https://pancakeswap.finance/info/token/${address}`
}

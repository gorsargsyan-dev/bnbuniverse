export { default as AppCountDown } from '../../components/app/CountDown.vue'
export { default as AppCountUp } from '../../components/app/CountUp.vue'
export { default as AppDropdown } from '../../components/app/Dropdown.vue'
export { default as AppInput } from '../../components/app/Input.vue'
export { default as AppSort } from '../../components/app/Sort.vue'
export { default as AppSwitcher } from '../../components/app/Switcher.vue'
export { default as CaseOpenButtons } from '../../components/case/OpenButtons.vue'
export { default as CommonCollectType } from '../../components/common/CollectType.vue'
export { default as CommonDropdown } from '../../components/common/Dropdown.vue'
export { default as CommonMarketLimit } from '../../components/common/MarketLimit.vue'
export { default as CommonMenu } from '../../components/common/Menu.vue'
export { default as CommonMyRequest } from '../../components/common/MyRequest.vue'
export { default as CommonNftBlock } from '../../components/common/NftBlock.vue'
export { default as CommonNftBlockSmall } from '../../components/common/NftBlockSmall.vue'
export { default as CommonSwitcherPopup } from '../../components/common/SwitcherPopup.vue'
export { default as CommonTooltipInput } from '../../components/common/TooltipInput.vue'
export { default as FarmsNfts } from '../../components/farms/Nfts.vue'
export { default as FarmsTokenBlock } from '../../components/farms/TokenBlock.vue'
export { default as FarmsTokens } from '../../components/farms/Tokens.vue'
export { default as IndexBlocks } from '../../components/index/Blocks.vue'
export { default as LayoutFooter } from '../../components/layout/Footer.vue'
export { default as LayoutNavbar } from '../../components/layout/Navbar.vue'
export { default as NftChartjs } from '../../components/nft/Chartjs.vue'
export { default as NftInventory } from '../../components/nft/Inventory.vue'
export { default as NftMarket } from '../../components/nft/Market.vue'
export { default as NftChart } from '../../components/nft/NftChart.vue'
export { default as NftRequestBlock } from '../../components/nft/RequestBlock.vue'
export { default as PopupsCase } from '../../components/popups/Case.vue'
export { default as PopupsCollect } from '../../components/popups/Collect.vue'
export { default as PopupsGotNft } from '../../components/popups/GotNft.vue'
export { default as PopupsStakeUnstake } from '../../components/popups/StakeUnstake.vue'
export { default as PopupsStakeUnstakeNft } from '../../components/popups/StakeUnstakeNft.vue'
export { default as PopupsTradeNft } from '../../components/popups/TradeNft.vue'
export { default as PopupsTransaction } from '../../components/popups/Transaction.vue'
export { default as PopupsUnlock } from '../../components/popups/Unlock.vue'
export { default as PopupsWallet } from '../../components/popups/Wallet.vue'
export { default as PopupsBase } from '../../components/popups/_Base.vue'
export { default as PopupsWrapper } from '../../components/popups/_Wrapper.vue'
export { default as Web3Button } from '../../components/web3/Button.vue'
export { default as Web3ConnectionPlaceholder } from '../../components/web3/ConnectionPlaceholder.vue'
export { default as Web3Form } from '../../components/web3/Form.vue'

// nuxt/nuxt.js#8607
function wrapFunctional(options) {
  if (!options || !options.functional) {
    return options
  }

  const propKeys = Array.isArray(options.props) ? options.props : Object.keys(options.props || {})

  return {
    render(h) {
      const attrs = {}
      const props = {}

      for (const key in this.$attrs) {
        if (propKeys.includes(key)) {
          props[key] = this.$attrs[key]
        } else {
          attrs[key] = this.$attrs[key]
        }
      }

      return h(options, {
        on: this.$listeners,
        attrs,
        props,
        scopedSlots: this.$scopedSlots,
      }, this.$slots.default)
    }
  }
}

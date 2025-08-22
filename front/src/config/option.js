export const paymentStatus = t => {
  return [
    { value: '', label: `${t('page.select_payment_status')}` },
    { value: 1, label: `${t('page.payment_status_success')}` },
    { value: 2, label: `${t('page.payment_status_pending')}` },
    { value: 3, label: `${t('page.payment_status_retry')}` },
    { value: 4, label: `${t('page.payment_status_faild')}` },
  ];
};

export const SubscriptionStatus = t => {
  return [
    { value: '', label: `${t('page.select_subscription_status')}` },
    { value: 1, label: `${t('page.subscription_status_expire')}` },
    { value: 2, label: `${t('page.subscription_status_active')}` },
    { value: 3, label: `${t('page.subscription_status_cancel')}` },
    { value: 4, label: `${t('page.subscription_status_renewed')}` },
  ];
};

export const payoutStatusOption = t => {
  return [
    { value: '', label: `${t('page.select_payout_status')}` },
    { value: 1, label: `${t('page.orders_paid_status_name')}` },
    { value: 2, label: `${t('page.orders_unpaid_status_name')}` },
    { value: 3, label: `${t('page.orders_rejected_status_name')}` },
  ];
};

export const transactionTypeOption = t => {
  return [
    { value: '', label: `${t('page.select_transaction_type_status')}` },
    { value: 1, label: `${t('page.transaction_type_orders_name')}` },
    { value: 2, label: `${t('page.transaction_type_charge_name')}` },
  ];
};
export const orderStatusOption = t => {
  return [
    { value: '', label: t('page.transaction_order_status_label') },
    { value: 2, label: t('page.transaction_order_status_placed_name') },
    { value: 3, label: t('page.transaction_order_status_rx_accepted_name') },
    { value: 4, label: t('page.transaction_order_status_pharmacy_name') },
    { value: 5, label: t('page.transaction_order_status_shipped_name') },
    { value: 6, label: t('page.transaction_order_status_delivered_name') },
    { value: 7, label: t('page.transaction_order_status_canceled_name') },
  ];
};
export const optionActiveInactive = t => {
  return [
    { value: '', label: `${t('page.select_status')}` },
    { value: '1', label: `${t('page.active_status_name')}` },
    { value: '2', label: `${t('page.in_active_status_name')}` },
  ];
};

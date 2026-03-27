import Iyzipay from "iyzipay";

export async function POST() {
  // Logic to process the checkout, e.g., create an order, call payment API, etc.
  const iyzipay = new Iyzipay({
    apiKey: process.env.IYZICO_API_KEY || "",
    secretKey: process.env.IYZICO_SECRET_KEY || "",
    uri: process.env.IYZICO_BASE_URL || "",
  });

  const request = {
    locale: "tr",
    conversationId: "123456789",
    price: "1",
    paidPrice: "1.2",
    currency: "TRY",
    installment: 1,
    basketId: "B67832",
    paymentChannel: "WEB",
    paymentGroup: "PRODUCT",
    callbackUrl: "https://www.merchant.com/callback",
    buyer: {
      id: "BY789",
      name: "John",
      surname: "Doe",
      gsmNumber: "+905350000000",
      email: "john.doe@example.com",
      identityNumber: "12345678901",
      lastLoginDate: "2023-01-01 12:00:00",
      registrationDate: "2023-01-01 12:00:00",
      registrationAddress: "Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1",
      ip: "85.34.78.112",
      city: "Istanbul",
      country: "Turkey",
      zipCode: "34732"
    },
    shippingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1",
      zipCode: "34742"
    },
    billingAddress: {
      contactName: "Jane Doe",
      city: "Istanbul",
      country: "Turkey",
      address: "Nidakule Göztepe, Merdivenköy Mah. Bora Sok. No:1",
      zipCode: "34742"
    },
    basketItems: [
      {
        id: "BI101",
        name: "Binocular",
        category1: "Collectibles",
        category2: "Accessories",
        itemType: "PHYSICAL",
        price: "0.3"
      },
      {
        id: "BI102",
        name: "Game code",
        category1: "Game",
        category2: "Online Game Items",
        itemType: "VIRTUAL",
        price: "0.5"
      },
      {
        id: "BI103",
        name: "Usb",
        category1: "Electronics",
        category2: "Usb / Cable",
        itemType: "PHYSICAL",
        price: "0.2"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    iyzipay.checkoutFormInitialize.create(request, function (err, result) {
      if (err) {
        reject(err);
      } else {
        resolve(new Response(JSON.stringify(result), {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
          },
        }));
      }
    });
  });
}
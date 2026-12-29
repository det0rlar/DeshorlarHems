// Contact details for the public site.
export const STUDIO = {
  whatsappNumber: "2347035707214",
  instagramUrl:
    "https://www.instagram.com/de_shorlar_hems_?jplx=MWppbW4xMWliMzQ5OA%3D%3D&utm_source=qr",
  tiktokUrl:
    "https://www.tiktok.com/@deshorlar64?_r=1&_d=f2c4ih723b2m5b&sec_uid=MS4wLjABAAAAF89YylxNzlJ75ykZ0pwfvQe7fglhpfZbTLd63nJ1hA9WfSzITCVSCv48DIiDrlFd&share_author_id=7240971488991118341&sharer_language=en&source=h5_m&u_code=e89dhca3la1a7k&item_author_type=1&utm_source=copy&tt_from=copy&enable_checksum=1&utm_medium=ios&share_link_id=1A0C1C47-2222-4CDF-87A1-1774A84D446E&user_id=7240971488991118341&sec_user_id=MS4wLjABAAAAF89YylxNzlJ75ykZ0pwfvQe7fglhpfZbTLd63nJ1hA9WfSzITCVSCv48DIiDrlFd&social_share_type=4&ug_btm=b8727,b0&utm_campaign=client_share&share_app_id=1233",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

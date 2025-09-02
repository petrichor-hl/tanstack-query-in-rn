import { AxiosRequestConfig, AxiosResponse, Method } from "axios";
import { axiosInstance } from "../config/api.config";

export interface TypedAxiosRequestConfig<T> extends AxiosRequestConfig<T> {
  method: Method;
  params?: T;
}

// Generic API request
export const ApiRequest = async <RequestType, ResponseType>(
  config: TypedAxiosRequestConfig<RequestType>
): Promise<ResponseType> => {
  const response = await axiosInstance.request<
    ResponseType,
    AxiosResponse<ResponseType, RequestType>,
    RequestType
  >(config);

  return response.data;
};

/*

interface TypedAxiosRequestConfig<T> extends AxiosRequestConfig<T> {
  params?: T;
}

Giải thích
Vì AxiosRequestConfig.params có type là any
Nên cần override lại để cho params có type

VD:
const paginationData = await ApiRequest<
  PaginationParams,
  Pagination<Venue>
>({
  url: '/recommendation/venue/self-different',
  method: 'GET',
  params: {
    page: 1,
    page_size: 20,
  },
});

Thuộc tính params có type là PaginationParams

----------------------------------------------------------------------

config: TypedAxiosRequestConfig<RequestType>

const response = await axiosInstance.request<
  ApiResult<ResponseType>,
  AxiosResponse<ApiResult<ResponseType>, RequestType>,
  RequestType
>(config);

request<T = any, R = AxiosResponse<T, D>, D = any>

Giải thích
1.
T = ApiResult<ResponseType>
Là kiểu dữ liệu trả về response.data

2.
D = RequestType
Là kiểu của payload được gửi kèm API
config.data: RequestType

VD:
ApiRequest<PayloadPutUserInteraction, any>({
  url: '/profile/user-interaction/',
  method: 'PUT',
  data: {
    venue_id: venueId,
    action_type: 'view',
    content: 'Great place!',
  },
});

Thuộc tính "data" sẽ có type là PayloadPutUserInteraction

3.
R = AxiosResponse<ApiResult<ResponseType>, RequestType>
Là kiểu dữ liệu của response
*/

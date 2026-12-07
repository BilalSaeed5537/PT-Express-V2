import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:9000/api/v1',

    prepareHeaders: (headers) => {
      const userStr = localStorage.getItem('user');

      if (userStr) {
        try {
          const user = JSON.parse(userStr);
          if (user?.token) {
            headers.set('Authorization', `Bearer ${user.token}`);
          } else {
            console.warn('[API] No token found in user object:', user);
          }
        } catch (error) {
          console.error('Error parsing user from localStorage:', error);
        }
      } else {
        console.warn('[API] No user found in localStorage');
      }

      return headers;
    },
  }),

  tagTypes: ['User', 'Shipment', 'Customer', 'Contact'],

  endpoints: (builder) => ({
    // ─── AUTH ─────────────────────────────────────────────────────────────────

    loginUser: builder.mutation({
      query: (data) => ({
        url: '/auth/customer/login',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Customer', 'User'],
    }),

    registerUser: builder.mutation({
      query: (data) => ({
        url: '/customers/register',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Customer'],
    }),

    // ─── SHIPMENTS ────────────────────────────────────────────────────────────

    // GET /shipments — authenticated customer can see their own shipments
    getShipments: builder.query({
      query: () => '/shipments',
      providesTags: ['Shipment'],
    }),

    // POST /shipments/customer-request — create a new shipment (auth required)
    createShipment: builder.mutation({
      query: (data) => ({
        url: '/shipments/customer-request',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Shipment'],
    }),

    // ─── VERIFY EMAIL ─────────────────────────────────────────────────────────

    verifyEmail: builder.mutation({
      query: (token) => ({
        url: `/customers/verify-email?token=${token}`,
        method: 'GET',
      }),
    }),

    // ─── CUSTOMER PROFILE ─────────────────────────────────────────────────────

    getCustomerProfile: builder.query({
      query: () => '/customers/profile',
      providesTags: ['Customer'],
    }),

    // ─── LOGOUT ───────────────────────────────────────────────────────────────

    logoutUser: builder.mutation({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Customer', 'User', 'Shipment'],
    }),

    // ─── TRACKING ─────────────────────────────────────────────────────────────
    // GET /shipments/:id (auth required)
    // The :id param accepts the numeric shipment ID or reference number.
    // When the user provides a reference number (e.g. SHP-20260101-ABC123) the
    // backend resolves it via findFirst on the CUSTOMER's own shipments.

    getTrackingInfo: builder.query({
      async queryFn(trackingId, _queryApi, _extraOptions, fetchWithBQ) {
        let shipmentId = trackingId;

        // If trackingId is a string like "SHP-123", find its numeric ID first
        if (isNaN(trackingId)) {
          const shipmentsResult = await fetchWithBQ('/shipments');
          if (shipmentsResult.error) return { error: shipmentsResult.error };

          const shipmentsList = shipmentsResult.data?.data?.shipments || shipmentsResult.data?.data || [];
          const foundShipment = shipmentsList.find((s) => s.referenceNumber === trackingId);

          if (!foundShipment) {
            return {
              error: {
                status: 404,
                data: { message: 'Shipment not found with that reference number' },
              },
            };
          }
          
          shipmentId = foundShipment.id;
        }

        // Fetch the full shipment details using the numeric ID
        const result = await fetchWithBQ(`/shipments/${shipmentId}`);
        return result.error ? { error: result.error } : { data: result.data };
      },
      providesTags: (result, error, trackingId) => [
        { type: 'Shipment', id: trackingId },
      ],
    }),

    // ─── QUOTE ────────────────────────────────────────────────────────────────
    // POST /customers/quote  (no auth required)
    // Body  : { weight: number, unitType: string, destination: string }
    // Response: { totalPrice, breakdown: { baseCost, additionalCost }, inputSummary }

    getQuote: builder.mutation({
      query: (data) => ({
        url: '/customers/quote',
        method: 'POST',
        body: data,
      }),
    }),

    // ─── CONTACT / INQUIRY ───────────────────────────────────────────────────
    // POST /customers/contact  (no auth required)
    // Body  : { fullName, corporateEmail, serviceOfInterest, message }

    sendContactMessage: builder.mutation({
      query: (data) => ({
        url: '/customers/contact',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Contact'],
    }),
  }),
});

export const {
  useLoginUserMutation,
  useRegisterUserMutation,
  useGetShipmentsQuery,
  useCreateShipmentMutation,
  useVerifyEmailMutation,
  useGetCustomerProfileQuery,
  useLogoutUserMutation,
  useGetTrackingInfoQuery,
  useGetQuoteMutation,
  useSendContactMessageMutation,
} = api;

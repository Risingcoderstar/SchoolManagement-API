export const getPagination = (page, limit) => {

    const currentPage = Math.max(
        Number(page) || 1,
        1
    );

    const pageSize = Math.min(
        Math.max(Number(limit) || 10, 1),
        100
    );

    const skip = (currentPage - 1) * pageSize;

    return {
        page: currentPage,
        limit: pageSize,
        skip
    };
};


export const getPaginationResponse = (
    page,
    limit,
    total
) => {

    return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
    };
};